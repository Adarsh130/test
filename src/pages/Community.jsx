import React from 'react';
import { Users, ThumbsUp, MessageSquare } from 'lucide-react';

const Community = () => {
  const posts = [
    { id: 1, author: 'Alice', title: 'BTC Swing Strategy', votes: 128, comments: 24 },
    { id: 2, author: 'Bob', title: 'ETH Breakout Setup', votes: 76, comments: 12 },
  ];

  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
          <Users className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-white">Community Hub</h1>
          <p className="text-sm text-dark-400">Share and upvote strategies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {posts.map(p => (
          <div className="card" key={p.id}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-white font-semibold">{p.title}</h3>
                <div className="text-xs text-dark-400">by {p.author}</div>
              </div>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1 text-green-400">
                  <ThumbsUp className="w-4 h-4" />
                  <span>{p.votes}</span>
                </div>
                <div className="flex items-center space-x-1 text-primary-400">
                  <MessageSquare className="w-4 h-4" />
                  <span>{p.comments}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;
