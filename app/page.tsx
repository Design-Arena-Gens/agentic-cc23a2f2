'use client';

import { useState } from 'react';
import {
  GitCommit,
  GitPullRequest,
  Code,
  Users,
  TrendingUp,
  Award,
  Calendar,
  FileCode
} from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

// Sample data - in production this would come from GitHub API or similar
const generateDeveloperData = () => [
  {
    id: 1,
    name: "Alex Chen",
    avatar: "AC",
    commits: 342,
    prsCreated: 87,
    prsMerged: 82,
    linesAdded: 15420,
    linesRemoved: 8230,
    issuesClosed: 45,
    codeReviews: 156,
    avgPRSize: 234,
    impactScore: 94,
    repos: ["frontend", "api", "shared-utils"],
    activeRepos: 3,
    mergeTime: 4.2,
    cycleTime: 2.1
  },
  {
    id: 2,
    name: "Jordan Smith",
    avatar: "JS",
    commits: 298,
    prsCreated: 72,
    prsMerged: 70,
    linesAdded: 12340,
    linesRemoved: 6120,
    issuesClosed: 38,
    codeReviews: 203,
    avgPRSize: 187,
    impactScore: 89,
    repos: ["backend", "api", "infrastructure"],
    activeRepos: 3,
    mergeTime: 3.8,
    cycleTime: 1.9
  },
  {
    id: 3,
    name: "Sam Taylor",
    avatar: "ST",
    commits: 425,
    prsCreated: 103,
    prsMerged: 98,
    linesAdded: 18920,
    linesRemoved: 9450,
    issuesClosed: 52,
    codeReviews: 124,
    avgPRSize: 289,
    impactScore: 96,
    repos: ["frontend", "mobile", "design-system"],
    activeRepos: 3,
    mergeTime: 5.1,
    cycleTime: 2.4
  },
  {
    id: 4,
    name: "Morgan Lee",
    avatar: "ML",
    commits: 267,
    prsCreated: 64,
    prsMerged: 61,
    linesAdded: 10230,
    linesRemoved: 5670,
    issuesClosed: 31,
    codeReviews: 178,
    avgPRSize: 198,
    impactScore: 85,
    repos: ["api", "database", "backend"],
    activeRepos: 3,
    mergeTime: 3.5,
    cycleTime: 1.7
  },
  {
    id: 5,
    name: "Casey Wilson",
    avatar: "CW",
    commits: 389,
    prsCreated: 95,
    prsMerged: 91,
    linesAdded: 16780,
    linesRemoved: 7890,
    issuesClosed: 47,
    codeReviews: 142,
    avgPRSize: 256,
    impactScore: 92,
    repos: ["infrastructure", "devops", "monitoring"],
    activeRepos: 3,
    mergeTime: 4.6,
    cycleTime: 2.2
  }
];

const activityData = [
  { week: 'W1', commits: 245, prs: 48, reviews: 132 },
  { week: 'W2', commits: 289, prs: 56, reviews: 145 },
  { week: 'W3', commits: 312, prs: 62, reviews: 158 },
  { week: 'W4', commits: 267, prs: 51, reviews: 149 },
  { week: 'W5', commits: 298, prs: 58, reviews: 167 },
  { week: 'W6', commits: 334, prs: 67, reviews: 178 },
  { week: 'W7', chains: 301, prs: 61, reviews: 164 },
  { week: 'W8', commits: 276, prs: 54, reviews: 152 },
];

const repoDistribution = [
  { name: 'frontend', value: 35, color: '#3b82f6' },
  { name: 'backend', value: 28, color: '#8b5cf6' },
  { name: 'api', value: 22, color: '#ec4899' },
  { name: 'infrastructure', value: 15, color: '#f59e0b' },
];

export default function Dashboard() {
  const [selectedDev, setSelectedDev] = useState<number | null>(null);
  const [timeRange, setTimeRange] = useState('30d');
  const developers = generateDeveloperData();

  const selectedDevData = selectedDev
    ? developers.find(d => d.id === selectedDev)
    : null;

  const teamStats = {
    totalCommits: developers.reduce((sum, dev) => sum + dev.commits, 0),
    totalPRs: developers.reduce((sum, dev) => sum + dev.prsCreated, 0),
    avgMergeTime: (developers.reduce((sum, dev) => sum + dev.mergeTime, 0) / developers.length).toFixed(1),
    totalReviews: developers.reduce((sum, dev) => sum + dev.codeReviews, 0),
  };

  const devPerformanceRadar = selectedDevData ? [
    { metric: 'Commits', value: Math.min(selectedDevData.commits / 5, 100), fullMark: 100 },
    { metric: 'PRs', value: Math.min(selectedDevData.prsCreated, 100), fullMark: 100 },
    { metric: 'Reviews', value: Math.min(selectedDevData.codeReviews / 2, 100), fullMark: 100 },
    { metric: 'Issues', value: Math.min(selectedDevData.issuesClosed * 2, 100), fullMark: 100 },
    { metric: 'Impact', value: selectedDevData.impactScore, fullMark: 100 },
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                SWE Performance Dashboard
              </h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">
                Track developer impact and productivity across repositories
              </p>
            </div>
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
              <option value="1y">Last year</option>
            </select>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Team Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={<GitCommit className="w-6 h-6" />}
            label="Total Commits"
            value={teamStats.totalCommits.toLocaleString()}
            change="+12.5%"
            positive={true}
            color="blue"
          />
          <StatCard
            icon={<GitPullRequest className="w-6 h-6" />}
            label="Pull Requests"
            value={teamStats.totalPRs.toLocaleString()}
            change="+8.3%"
            positive={true}
            color="purple"
          />
          <StatCard
            icon={<Calendar className="w-6 h-6" />}
            label="Avg Merge Time"
            value={`${teamStats.avgMergeTime}h`}
            change="-15.2%"
            positive={true}
            color="green"
          />
          <StatCard
            icon={<Code className="w-6 h-6" />}
            label="Code Reviews"
            value={teamStats.totalReviews.toLocaleString()}
            change="+18.7%"
            positive={true}
            color="orange"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Team Activity Chart */}
          <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Team Activity Trends
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={activityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="week" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: 'none',
                    borderRadius: '8px',
                    color: '#fff'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="commits" stroke="#3b82f6" strokeWidth={2} name="Commits" />
                <Line type="monotone" dataKey="prs" stroke="#8b5cf6" strokeWidth={2} name="Pull Requests" />
                <Line type="monotone" dataKey="reviews" stroke="#ec4899" strokeWidth={2} name="Reviews" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Repository Distribution */}
          <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <FileCode className="w-5 h-5 text-purple-600" />
              Repo Distribution
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={repoDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {repoDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {repoDistribution.map((repo) => (
                <div key={repo.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: repo.color }}></div>
                    <span className="text-slate-700 dark:text-slate-300 capitalize">{repo.name}</span>
                  </div>
                  <span className="font-semibold text-slate-900 dark:text-white">{repo.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Developer Performance Table */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 mb-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-green-600" />
            Developer Performance
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Developer</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Commits</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">PRs</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Reviews</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Lines Changed</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Impact Score</th>
                  <th className="text-center py-3 px-4 text-sm font-semibold text-slate-700 dark:text-slate-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {developers.sort((a, b) => b.impactScore - a.impactScore).map((dev) => (
                  <tr
                    key={dev.id}
                    className={`border-b border-slate-100 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors ${
                      selectedDev === dev.id ? 'bg-blue-50 dark:bg-blue-900/20' : ''
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
                          {dev.avatar}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{dev.name}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">{dev.activeRepos} repos</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-center py-4 px-4 text-slate-900 dark:text-white font-medium">{dev.commits}</td>
                    <td className="text-center py-4 px-4">
                      <div className="text-slate-900 dark:text-white font-medium">{dev.prsMerged}/{dev.prsCreated}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{Math.round(dev.prsMerged / dev.prsCreated * 100)}% merged</div>
                    </td>
                    <td className="text-center py-4 px-4 text-slate-900 dark:text-white font-medium">{dev.codeReviews}</td>
                    <td className="text-center py-4 px-4">
                      <div className="text-green-600 text-sm">+{dev.linesAdded.toLocaleString()}</div>
                      <div className="text-red-600 text-sm">-{dev.linesRemoved.toLocaleString()}</div>
                    </td>
                    <td className="text-center py-4 px-4">
                      <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold">
                        <Award className="w-4 h-4" />
                        {dev.impactScore}
                      </div>
                    </td>
                    <td className="text-center py-4 px-4">
                      <button
                        onClick={() => setSelectedDev(selectedDev === dev.id ? null : dev.id)}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
                      >
                        {selectedDev === dev.id ? 'Hide' : 'Details'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Developer Detail View */}
        {selectedDevData && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Performance Radar */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                {selectedDevData.name} - Performance Metrics
              </h2>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={devPerformanceRadar}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="metric" stroke="#64748b" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} stroke="#64748b" />
                  <Radar name={selectedDevData.name} dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Stats */}
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                Detailed Statistics
              </h2>
              <div className="space-y-4">
                <DetailRow label="Average PR Size" value={`${selectedDevData.avgPRSize} lines`} />
                <DetailRow label="Merge Time" value={`${selectedDevData.mergeTime} hours`} />
                <DetailRow label="Cycle Time" value={`${selectedDevData.cycleTime} days`} />
                <DetailRow label="Issues Closed" value={selectedDevData.issuesClosed.toString()} />
                <DetailRow label="Active Repositories" value={selectedDevData.repos.join(', ')} />
                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700 dark:text-slate-300 font-semibold">Overall Impact Score</span>
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-blue-500 rounded-full"
                          style={{ width: `${selectedDevData.impactScore}%` }}
                        ></div>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">{selectedDevData.impactScore}/100</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team Comparison */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-600" />
            Team Comparison
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={developers}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff'
                }}
              />
              <Legend />
              <Bar dataKey="commits" fill="#3b82f6" name="Commits" />
              <Bar dataKey="prsCreated" fill="#8b5cf6" name="PRs" />
              <Bar dataKey="codeReviews" fill="#ec4899" name="Reviews" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-600 dark:text-slate-400 text-sm">
            SWE Performance Dashboard - Track, measure, and improve developer productivity
          </p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  change,
  positive,
  color
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  change: string;
  positive: boolean;
  color: string;
}) {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    purple: 'from-purple-500 to-purple-600',
    green: 'from-green-500 to-green-600',
    orange: 'from-orange-500 to-orange-600',
  }[color];

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg bg-gradient-to-br ${colorClasses} text-white`}>
          {icon}
        </div>
        <span className={`text-sm font-semibold ${positive ? 'text-green-600' : 'text-red-600'}`}>
          {change}
        </span>
      </div>
      <h3 className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-1">{label}</h3>
      <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2">
      <span className="text-slate-600 dark:text-slate-400">{label}</span>
      <span className="font-semibold text-slate-900 dark:text-white">{value}</span>
    </div>
  );
}
