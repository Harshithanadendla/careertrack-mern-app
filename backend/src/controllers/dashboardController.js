import { Application, APPLICATION_STATUSES } from '../models/Application.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const now = new Date();
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

  const [statusCounts, upcomingInterviews, monthly, recent] = await Promise.all([
    Application.aggregate([
      { $match: { userId } },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Application.find({ userId, interviewDate: { $gte: now } })
      .sort({ interviewDate: 1 })
      .limit(5),
    Application.aggregate([
      { $match: { userId, applicationDate: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { y: { $year: '$applicationDate' }, m: { $month: '$applicationDate' } },
          count: { $sum: 1 },
        },
      },
    ]),
    Application.find({ userId }).sort({ updatedAt: -1 }).limit(5),
  ]);

  const byStatus = Object.fromEntries(APPLICATION_STATUSES.map((s) => [s, 0]));
  for (const { _id, count } of statusCounts) byStatus[_id] = count;
  const total = Object.values(byStatus).reduce((sum, n) => sum + n, 0);

  const monthlyMap = new Map(monthly.map(({ _id, count }) => [`${_id.y}-${_id.m}`, count]));
  const timeline = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return {
      month: d.toLocaleString('en-US', { month: 'short' }),
      count: monthlyMap.get(`${d.getFullYear()}-${d.getMonth() + 1}`) || 0,
    };
  });

  const responded = total - byStatus.Applied;
  res.json({
    success: true,
    data: {
      total,
      byStatus,
      responseRate: total ? Math.round((responded / total) * 100) : 0,
      upcomingInterviews,
      timeline,
      recent,
    },
  });
});
