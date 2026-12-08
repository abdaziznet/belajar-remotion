import React from 'react';
import { Slide00Title } from './Slide00Title';
import { Slide01Background } from './Slide01Background';
import { Slide02Problem } from './Slide02Problem';
import { Slide03Solution } from './Slide03Solution';
import { Slide04HowItWorks } from './Slide04HowItWorks';
import { Slide05Features } from './Slide05Features';
import { Slide06Ecosystem } from './Slide06Ecosystem';
import { Slide07CodeToVideo } from './Slide07CodeToVideo';
import { Slide08UseCases } from './Slide08UseCases';
import { Slide09Comparison } from './Slide09Comparison';
import { Slide10Closing } from './Slide10Closing';
import { Slide11ThankYou } from './Slide11ThankYou';

export interface SlideComponentProps {
  slideIndex: number;
  totalSlides: number;
}

export const SLIDE_COMPONENTS: React.FC<SlideComponentProps>[] = [
  Slide00Title,
  Slide01Background,
  Slide02Problem,
  Slide03Solution,
  Slide04HowItWorks,
  Slide05Features,
  Slide06Ecosystem,
  Slide07CodeToVideo,
  Slide08UseCases,
  Slide09Comparison,
  Slide10Closing,
  Slide11ThankYou,
];
