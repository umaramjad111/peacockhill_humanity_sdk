
import React, { useState } from 'react';
import { BookOpen, Code, Trophy, ArrowLeft, Check, Lock, X, Database, Clock, Mail, BadgeCheck, Shield, User } from 'lucide-react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from './Button';

function Academy() {
  const [activeSection, setActiveSection] = useState('learn');
  const [activeChallenge, setActiveChallenge] = useState(false);
  const [activeAchievement, setActiveAchievement] = useState<string | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

   const { isAuthenticated, logout, tokenData, presets } = useAuth();
    const environment = import.meta.env.VITE_HUMANITY_ENVIRONMENT || 'sandbox';
  
    if (!isAuthenticated) {
      return <Navigate to="/" />;
    }
  
    console.log('Dashboard tokenData:', tokenData);
  
    const expiresIn = tokenData?.expiresIn ? Math.floor(tokenData.expiresIn / 60) : 0;
    const authorizationId = tokenData?.authorizationId || tokenData?.authorization_id || '—';
  
      // Extract is_human value from presets
    const isHumanPreset = presets?.find((p: any) => p.preset === 'isHuman');
    const isHuman = isHumanPreset?.value === true;
    
    // Extract email if available
    const emailPreset = presets?.find((p: any) => p.preset === 'email');
    const userEmail = emailPreset?.value || null;
  
    console.log("isHuman" , isHuman);
    
// Get humanity verification status
  const humanityVerified = tokenData?.humanityVerified || false;
  const verificationLevel = tokenData?.verificationLevel || 'Basic';

  const quizQuestion = {
    question: "What is the purpose of SPDX-License-Identifier?",
    answers: [
      {
        text: "To specify the smart contract's license type",
        correct: true
      },
      {
        text: "To identify the contract creator",
        correct: false
      },
      {
        text: "To set the contract version",
        correct: false
      }
    ]
  };

  const achievements = [
    {
      id: 'first-contract',
      title: 'First Contract',
      description: 'Deploy your first smart contract',
      status: 'locked', // locked, in-progress, completed
      requirements: [
        'Complete Challenge 1: Hello Smart Contract',
        'Deploy the contract to a test network',
        'Verify the contract on the blockchain explorer'
      ],
      reward: '100 XP'
    },
    {
      id: 'code-master',
      title: 'Code Master',
      description: 'Complete 5 coding challenges',
      status: 'locked',
      requirements: [
        'Complete any 5 smart contract challenges',
        'Achieve a score of 80% or higher on each challenge'
      ],
      reward: '500 XP'
    }
  ];

  const AchievementDetails = ({ achievement }: { achievement: typeof achievements[0] }) => (
    <div>
      <button 
        onClick={() => setActiveAchievement(null)}
        className="flex items-center gap-2 text-purple-200 hover:text-white mb-6"
      >
        <ArrowLeft size={20} />
        Back to Achievements
      </button>
      
      <div className="bg-purple-700/50 p-6 rounded-lg">
        <div className="flex items-center gap-4 mb-6">
          <Trophy className="w-16 h-16 text-yellow-400" />
          <div>
            <h3 className="text-2xl font-bold">{achievement.title}</h3>
            <p className="text-purple-200">{achievement.description}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h4 className="font-semibold mb-3">Requirements:</h4>
            <ul className="space-y-3">
              {achievement.requirements.map((req, index) => (
                <li key={index} className="flex items-center gap-2 text-purple-200">
                  {achievement.status === 'completed' ? (
                    <Check size={20} className="text-green-400" />
                  ) : (
                    <Lock size={20} className="text-purple-400" />
                  )}
                  {req}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Reward:</h4>
            <p className="text-purple-200">{achievement.reward}</p>
          </div>

          {achievement.status === 'locked' && (
            <div className="bg-purple-600/30 p-4 rounded-lg">
              <p className="text-purple-200">
                Complete the requirements to unlock this achievement!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const CodeEditor = () => (
    <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm">
      <pre className="text-green-400">
        {`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Greeting {
    string private message;

    // TODO: Create a constructor to set the initial message
    
    // TODO: Create a function to update the message
    
    // TODO: Create a function to retrieve the message
}`}
      </pre>
    </div>
  );

  const Challenge = () => (
    <div>
      <button 
        onClick={() => {
          setActiveChallenge(false);
          setSelectedAnswer(null);
        }}
        className="flex items-center gap-2 text-purple-200 hover:text-white mb-6"
      >
        <ArrowLeft size={20} />
        Back to Challenges
      </button>
      
      <div className="space-y-6">
        <div className="bg-purple-700/50 p-6 rounded-lg">
          <h3 className="text-2xl font-bold mb-4">Challenge 1: Hello Smart Contract</h3>
          <p className="text-purple-200 mb-4">
            In this challenge, you'll create a simple smart contract that can store and retrieve a greeting message.
          </p>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Objectives:</h4>
              <ul className="list-disc list-inside text-purple-200 space-y-2">
                <li>Create a constructor that sets an initial greeting message</li>
                <li>Implement a function to update the message</li>
                <li>Implement a function to retrieve the message</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Starter Code:</h4>
              <CodeEditor />
            </div>
          </div>
        </div>

        <div className="bg-purple-700/50 p-6 rounded-lg">
          <h4 className="font-semibold mb-4">Test Your Knowledge:</h4>
          <div className="space-y-4">
            <div>
              <p className="text-purple-200 mb-2">{quizQuestion.question}</p>
              <div className="space-y-2">
                {quizQuestion.answers.map((answer, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedAnswer(index)}
                    className={`w-full text-left p-3 rounded transition-colors flex items-center justify-between ${
                      selectedAnswer === index
                        ? answer.correct
                          ? 'bg-green-600/50 hover:bg-green-600/70'
                          : 'bg-red-600/50 hover:bg-red-600/70'
                        : 'bg-purple-600/50 hover:bg-purple-600'
                    }`}
                    disabled={selectedAnswer !== null}
                  >
                    <span>{answer.text}</span>
                    {selectedAnswer === index && (
                      answer.correct ? (
                        <Check className="text-green-400" size={20} />
                      ) : (
                        <X className="text-red-400" size={20} />
                      )
                    )}
                  </button>
                ))}
              </div>
              {selectedAnswer !== null && (
                <div className={`mt-4 p-3 rounded ${
                  quizQuestion.answers[selectedAnswer].correct
                    ? 'bg-green-600/30 text-green-200'
                    : 'bg-red-600/30 text-red-200'
                }`}>
                  {quizQuestion.answers[selectedAnswer].correct
                    ? 'Correct! The SPDX-License-Identifier is used to specify the license type of the smart contract.'
                    : 'Incorrect. The SPDX-License-Identifier is used to specify the license type of the smart contract.'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-indigo-900 text-white">
      <div className="container mx-auto px-4 py-8">
       { isAuthenticated && <div className="flex justify-end">
         <Button variant="ghost" className='bg-[#000]' onClick={logout}>
            Sign out
          </Button>
          </div>}

            {/* Header with Humanity Status */}
        <div className="flex justify-between items-start mb-8 mt-4">
          <div className="flex-1">
            {/* Humanity Status Card */}
            <div className="bg-gradient-to-r from-[#4c2185] to-[#4c2185] backdrop-blur-sm rounded-xl p-6 mb-6 border border-purple-400/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <Shield className="w-8 h-8 text-purple-300" />
                  <h3 className="text-xl font-semibold">Humanity Verification Status</h3>
                </div>
                <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  humanityVerified || isHuman
                    ? 'bg-green-500/20 text-green-300 border border-green-500/50'
                    : 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/50'
                }`}>
                  {humanityVerified || isHuman ? 'Verified ✓' : 'Pending Verification'}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <BadgeCheck className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Verification Level</span>
                  </div>
                  <p className="font-semibold">{verificationLevel}</p>
                </div>
                
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Mail className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Email</span>
                  </div>
                  <p className="font-semibold truncate">{userEmail || 'Not provided'}</p>
                </div>
                
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Session Expires In</span>
                  </div>
                  <p className="font-semibold">{expiresIn > 0 ? `${expiresIn} minutes` : '—'}</p>
                </div>
                
                <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Environment</span>
                  </div>
                  <p className="font-semibold capitalize">{environment}</p>
                </div>

                 <div className="bg-white/5 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <Database className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Is Human</span>
                  </div>
                  <p className="font-semibold capitalize">{isHuman ? "Yes" : 'No'}</p>
                </div>
              </div>
              
              {authorizationId !== '—' && (
                <div className="mt-3 pt-3 border-t border-purple-400/30">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-purple-300" />
                    <span className="text-xs text-purple-200">Authorization ID:</span>
                    <span className="text-xs font-mono">{authorizationId}</span>
                  </div>
                </div>
              )}
            </div>
            </div>
            </div>

        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Smart Contract Academy</h1>
          <p className="text-xl text-purple-200">Learn smart contracts through interactive challenges</p>
        </header>

        <nav className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => {
              setActiveSection('learn');
              setActiveChallenge(false);
              setActiveAchievement(null);
              setSelectedAnswer(null);
            }}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeSection === 'learn'
                ? 'bg-purple-500'
                : 'bg-purple-800 hover:bg-purple-700'
            }`}
          >
            <BookOpen size={20} />
            Learn
          </button>
          <button
            onClick={() => {
              setActiveSection('practice');
              setActiveChallenge(false);
              setActiveAchievement(null);
              setSelectedAnswer(null);
            }}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeSection === 'practice'
                ? 'bg-purple-500'
                : 'bg-purple-800 hover:bg-purple-700'
            }`}
          >
            <Code size={20} />
            Practice
          </button>
          <button
            onClick={() => {
              setActiveSection('achievements');
              setActiveChallenge(false);
              setActiveAchievement(null);
              setSelectedAnswer(null);
            }}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 ${
              activeSection === 'achievements'
                ? 'bg-purple-500'
                : 'bg-purple-800 hover:bg-purple-700'
            }`}
          >
            <Trophy size={20} />
            Achievements
          </button>
        </nav>

        <main className="bg-purple-800/50 rounded-lg p-6">
          {activeSection === 'learn' && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Smart Contract Fundamentals</h2>
              <div className="grid gap-6">
                <div className="bg-purple-700/50 p-4 rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">What are Smart Contracts?</h3>
                  <p className="text-purple-200">
                    Smart contracts are self-executing contracts with the terms of the agreement directly 
                    written into code. They run on blockchain networks, enabling trustless and automated transactions.
                  </p>
                </div>
                <div className="bg-purple-700/50 p-4 rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">Key Concepts</h3>
                  <ul className="list-disc list-inside text-purple-200 space-y-2">
                    <li>Immutability and transparency</li>
                    <li>Decentralized execution</li>
                    <li>Automated enforcement</li>
                    <li>Gas fees and optimization</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'practice' && !activeChallenge && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Practice Challenges</h2>
              <div className="grid gap-6">
                <div className="bg-purple-700/50 p-4 rounded-lg">
                  <h3 className="text-xl font-semibold mb-2">Challenge 1: Hello Smart Contract</h3>
                  <p className="text-purple-200 mb-4">
                    Create your first smart contract that stores and retrieves a greeting message.
                  </p>
                  <button 
                    onClick={() => setActiveChallenge(true)}
                    className="bg-purple-500 hover:bg-purple-600 px-4 py-2 rounded transition-colors"
                  >
                    Start Challenge
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeSection === 'practice' && activeChallenge && (
            <Challenge />
          )}

          {activeSection === 'achievements' && !activeAchievement && (
            <div>
              <h2 className="text-2xl font-bold mb-4">Your Achievements</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <button
                    key={achievement.id}
                    onClick={() => setActiveAchievement(achievement.id)}
                    className="bg-purple-700/50 p-4 rounded-lg text-center hover:bg-purple-700/70 transition-colors"
                  >
                    <Trophy className="w-12 h-12 mx-auto mb-2 text-yellow-400" />
                    <h3 className="font-semibold">{achievement.title}</h3>
                    <p className="text-sm text-purple-200">{achievement.description}</p>
                    {achievement.status === 'locked' && (
                      <div className="mt-2 flex items-center justify-center gap-1 text-purple-400">
                        <Lock size={16} />
                        <span className="text-sm">Locked</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'achievements' && activeAchievement && (
            <AchievementDetails 
              achievement={achievements.find(a => a.id === activeAchievement)!}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default Academy;