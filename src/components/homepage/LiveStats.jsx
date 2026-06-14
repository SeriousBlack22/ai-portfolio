import { useEffect, useState } from 'react';

export default function LiveStats() {
  const [stats, setStats] = useState({ repos: 0, followers: 0, following: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch live GitHub stats
    fetch('https://api.github.com/users/SeriousBlack22')
      .then(res => res.json())
      .then(data => {
        setStats({
          repos: data.public_repos || 0,
          followers: data.followers || 0,
          following: data.following || 0
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="flex flex-wrap gap-4 mt-8 md:mt-12">
      <div className="flex-1 min-w-[120px] bg-primary-300/30 backdrop-blur-md border border-neon-cyan/30 rounded p-4 text-center group hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
        <span className="block text-xs font-mono text-neon-purple mb-1">REPOS</span>
        <span className="block text-3xl font-bold text-accent-100 group-hover:text-neon-cyan transition-colors">
          {loading ? '-' : stats.repos}
        </span>
      </div>
      
      <div className="flex-1 min-w-[120px] bg-primary-300/30 backdrop-blur-md border border-neon-cyan/30 rounded p-4 text-center group hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
        <span className="block text-xs font-mono text-neon-purple mb-1">FOLLOWERS</span>
        <span className="block text-3xl font-bold text-accent-100 group-hover:text-neon-cyan transition-colors">
          {loading ? '-' : stats.followers}
        </span>
      </div>

      <div className="flex-1 min-w-[120px] bg-primary-300/30 backdrop-blur-md border border-neon-cyan/30 rounded p-4 text-center group hover:border-neon-cyan hover:shadow-[0_0_15px_rgba(0,240,255,0.4)] transition-all">
        <span className="block text-xs font-mono text-neon-purple mb-1">SYSTEM STATUS</span>
        <span className="block text-xl font-bold text-accent-100 group-hover:text-neon-cyan transition-colors mt-2 animate-pulse">
          ONLINE
        </span>
      </div>
    </div>
  );
}
