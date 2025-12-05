import React from 'react';
import TextType from '../ui/TextType';

const MissionStatement = () => {
  return (
    <section className="py-40 relative overflow-visible min-h-screen flex items-center">
      <div className="absolute inset-0 bg-black/20 backdrop-blur-sm"></div>
      <div className="container mx-auto px-6 relative z-10 w-full">
        <div className="max-w-full mx-auto text-center">
          {/* Buy Back Your Time - with typing effect */}
          <div className="text-white overflow-visible w-full">
            <div className="overflow-hidden h-32 md:h-40 lg:h-56 xl:h-64 flex items-center justify-center w-full px-4">
              <TextType
                text={["BUY BACK YOUR TIME"]}
                typingSpeed={75}
                pauseDuration={1500}
                showCursor={true}
                cursorCharacter="|"
                className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase tracking-tighter font-black"
                loop={false}
                startOnVisible={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionStatement;
