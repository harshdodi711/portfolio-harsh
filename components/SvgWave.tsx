import React from 'react'

export default function SvgWave() {
  return (
    <div>
                <div className="animated-gradient-divider my-12">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g className="light-mode-gradient">
              <defs>
                <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDE047" stopOpacity="0.6"/>
                  <stop offset="50%" stopColor="#A855F7" stopOpacity="0.5"/>
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0.6"/>
                </linearGradient>
                <linearGradient id="waveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#A855F7" stopOpacity="0.4"/>
                  <stop offset="50%" stopColor="#EC4899" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#FDE047" stopOpacity="0.4"/>
                </linearGradient>
              </defs>
              <path className="wave-path" d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z" fill="url(#waveGradient)" opacity="0.6"/>
              <path className="wave-path" style={{animationDelay: '1s'}} d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,120 L0,120 Z" fill="url(#waveGradient2)" opacity="0.4"/>
              <path className="wave-path" style={{animationDelay: '2s'}} d="M0,80 C240,120 480,40 720,80 C960,120 1200,40 1440,80 L1440,120 L0,120 Z" fill="url(#waveGradient)" opacity="0.3"/>
            </g>
            <g className="dark-mode-gradient">
              <defs>
                <linearGradient id="darkWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FB923C" stopOpacity="0.7"/>
                  <stop offset="50%" stopColor="#9333EA" stopOpacity="0.6"/>
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0.7"/>
                </linearGradient>
                <linearGradient id="darkWaveGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#9333EA" stopOpacity="0.5"/>
                  <stop offset="50%" stopColor="#EC4899" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#FB923C" stopOpacity="0.5"/>
                </linearGradient>
              </defs>
              <path className="wave-path" d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,120 L0,120 Z" fill="url(#darkWaveGradient)" opacity="0.6"/>
              <path className="wave-path" style={{animationDelay: '1s'}} d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,120 L0,120 Z" fill="url(#darkWaveGradient2)" opacity="0.4"/>
              <path className="wave-path" style={{animationDelay: '2s'}} d="M0,80 C240,120 480,40 720,80 C960,120 1200,40 1440,80 L1440,120 L0,120 Z" fill="url(#darkWaveGradient)" opacity="0.3"/>
            </g>
          </svg>
        </div>
    </div>
  )
}
