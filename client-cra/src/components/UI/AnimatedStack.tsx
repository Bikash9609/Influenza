import { PropsWithChildren } from 'react';

import { Stack, StackProps } from '@mui/material';
import { animated, useSpring } from '@react-spring/web';

const AnimatedStackComp = animated(Stack);

export function AnimatedStack({ children, ...rest }: PropsWithChildren<StackProps>) {
  const animationProps = useSpring({
    opacity: 1,
    transform: 'translateX(0)',
    from: { opacity: 0, transform: 'scale(0.8, 0.8)' },
    to: { opacity: 1, transform: 'scale(1, 1)' },
  });

  return (
    <AnimatedStackComp {...rest} style={animationProps}>
      {children}
    </AnimatedStackComp>
  );
}
