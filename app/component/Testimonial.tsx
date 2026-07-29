import React from 'react';

type SocialIconProps = {
  size?: number;
  className?: string;
  strokeWidth?: number;
};

// Brand icons are not exported by this lucide-react version, so keep them local.
const Twitter = ({ size = 14, className }: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231h.001Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
  </svg>
);

const Instagram = ({
  size = 14,
  className,
  strokeWidth = 1.5,
}: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
  </svg>
);

const Youtube = ({
  size = 14,
  className,
  strokeWidth = 1.5,
}: SocialIconProps) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3" y="6" width="18" height="12" rx="3" />
    <path d="M10 9.75L15 12L10 14.25Z" fill="currentColor" stroke="none" />
  </svg>
);
  
type Platform = 'twitter' | 'instagram' | 'youtube';

type Testimonial = {
  type: 'video' | 'post';
  name: string;
  handle: string;
  platform: Platform;
  imageUrl: string;
  quote?: string;
  videoUrl?: string;
  postUrl?: string;
};

const fallbackAvatar = '/assets/white-38407c7df311d64b.svg';

const handleAvatarError = (event: React.SyntheticEvent<HTMLImageElement>) => {
  event.currentTarget.src = fallbackAvatar;
};

// Mock data for testimonials
const testimonials: Testimonial[] = [
  {
    type: 'video',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    videoUrl: '/assets/video-output-7BF29C44-C4AE-4F92-B220-7E1DB1D3D2DD-1-eead767f6b321216.mp4',
    postUrl: 'https://www.instagram.com/p/DMDMoFlI3iP/',
  },
  {
    type: 'post',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    quote: 'This isn’t a retreat. It’s a rite of passage, A checkpoint between who you were and who you are about to become.',
    
  },
  {
    type: 'post',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    quote: 'This is not for tourists or dabblers, Only for those carrying vision, weight, and fire You come here to reset the one thing that matters yourself.',
    
  },
  {
    type: 'video',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    videoUrl: 'https://player.vimeo.com/video/1105453403?badge=0&background=1',
    postUrl: 'https://www.instagram.com/p/DKMTqaBInZK/',
  },
  {
    type: 'video',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg', 
    videoUrl: 'https://player.vimeo.com/video/1105446465?badge=0&background=1',
    postUrl: 'https://www.instagram.com/p/DLjtX91I7dY/',
  },
  {
    type: 'post',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    quote: 'Some places change your environment.This one changes you.→ Apply to reset at Thybrid. #NoCrowds #OnlyClarity #EliteReset',
    
  },
  {
    type: 'post',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    quote: 'When was the last time you paused...not because you had to, but because you chose to?Thybrid is for that moment.→ Apply now.#ResetWithPurpose',
    
  },
  {
    type: 'video',
    name: 'thybridtraining',
    handle: '@thybrid_training',
    platform: 'instagram',
    imageUrl: '/assets/481316532-2418009905220251-2370193085184421123-n-1-4ca2718538084fa1.jpg',
    videoUrl: 'https://player.vimeo.com/video/1105452186?badge=0&background=1',
    postUrl: 'https://www.instagram.com/p/DKd_llBSp0q/',
  },
];

// Helper to get the correct platform icon
const PlatformIcon = ({ platform }: { platform: Platform }) => {
  switch (platform) {
    case 'twitter':
      return <Twitter size={14} className="text-gray-400" />;
    case 'instagram':
      return <Instagram size={14} className="text-gray-400" />;
    case 'youtube':
      return <Youtube size={14} className="text-gray-400" />;
    default:
      return null;
  }
};

// Reusable Testimonial Card Component
const TestimonialCard = ({ type, name, handle, platform, quote, imageUrl, videoUrl, postUrl }: Testimonial) => {
  if (type === 'video') {
    return (
      <a href={postUrl} target="_blank" rel="noopener noreferrer" className="block hover:opacity-90 transition-opacity duration-200">
        <div className="bg-gray-900/50 rounded-xl border border-gray-700/50 shadow-lg overflow-hidden relative">
          <div className="relative w-full" style={{ paddingTop: '125.77%' }}>
            <iframe
              src={videoUrl}
              frameBorder="0"
              allow="autoplay"
              className="absolute top-0 left-0 w-full h-full pointer-events-none"
              title={`Testimonial from ${name}`}
            ></iframe>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full p-6">
              <div className="flex items-center gap-3">
                  <img
                      src={imageUrl}
                      alt={name}
                      className="w-10 h-10 rounded-full object-cover border-2 border-white/50"
                      onError={handleAvatarError}
                  />
                  <div>
                      <p className="font-semibold text-white">{name}</p>
                      <div className="flex items-center gap-1.5">
                      <PlatformIcon platform={platform} />
                      <p className="text-xs text-gray-300">{handle}</p>
                      </div>
                  </div>
              </div>
          </div>
        </div>
      </a>
    );
  }

  // type === 'post'
  return (
    <a href={postUrl} target="_blank" rel="noopener noreferrer" className="block bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 shadow-lg hover:bg-gray-700/50 transition-colors">
        <div className="flex items-center gap-3 mb-4">
            <img
                src={imageUrl}
                alt={name}
                className="w-10 h-10 rounded-full object-cover"
                onError={handleAvatarError}
            />
            <div>
                <p className="font-semibold text-white">{name}</p>
                <div className="flex items-center gap-1.5">
                <PlatformIcon platform={platform} />
                <p className="text-xs text-gray-400">{handle}</p>
                </div>
            </div>
        </div>
        <p className="text-gray-300 text-base">{quote}</p>
    </a>
  );
};


// Main Testimonials Section Component
const SocialVideoSection = () => {
  return (
    // UPDATED: Reduced vertical padding on mobile for a tighter look.
    <section id="blog" className="bg-black text-white py-16 md:py-32">
      <div className="container mx-auto px-4 sm:px-6">

        {/* UPDATED: Adjusted bottom margin for mobile. */}
        {
        // <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 md:mb-12">
        //   // <div className="max-w-5xl mb-6 md:mb-0">
        //   //   {/* UPDATED: Reduced heading size on mobile for better readability. */}
        //   //   <h2 className="text-4xl md:text-5xl font-bold tracking-tight sm:text-3xl">
        //   //     Thybrid is changing thousands of lives
        //   //   </h2>
        //   //   <p className="mt-4 text-lg text-gray-400">
        //   //     Real people, real data, personalized impact.
        //   //   </p>
        //   // </div>
        //   <a href="https://www.instagram.com/thybridtraining?utm_source=ig_web_button_share_sheet&igsh=MWNyNGp2dzlkNDV5ag==" className="inline-block px-6 py-3 font-semibold bg-white text-black rounded-md hover:bg-gray-200 transition-colors flex-shrink-0">
        //     See more 
        //   </a>
        // </div>
        }
        {/* Masonry-style Testimonial Grid using CSS columns */}
        {/* This was already responsive, switching from 1 to 2 to 4 columns. */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="break-inside-avoid">
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SocialVideoSection;
