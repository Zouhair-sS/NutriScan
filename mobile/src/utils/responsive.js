import { useWindowDimensions } from 'react-native';
import { spacing } from '../theme';

/**
 * Lightweight responsive helpers built on useWindowDimensions so layouts
 * adapt smoothly across compact Android phones (~360px), large phones, and tablets.
 */
export function useResponsive() {
  const { width, height } = useWindowDimensions();

  const isCompact = width < 380;
  const isLarge = width >= 430;
  const isTablet = width >= 768;

  const horizontalPadding = isCompact ? spacing.md : isTablet ? spacing.xxxl : spacing.lg;
  const contentMaxWidth = isTablet ? 640 : undefined;

  return {
    width,
    height,
    isCompact,
    isLarge,
    isTablet,
    horizontalPadding,
    contentMaxWidth,
    scaleFont: (size) => {
      if (isCompact) return Math.max(11, Math.round(size * 0.94));
      if (isTablet) return Math.round(size * 1.06);
      return size;
    },
  };
}
