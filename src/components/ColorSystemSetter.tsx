'use client';

import {
  applyVariantToDOM,
  type ColorVariant,
} from '@hlt/react-component-library';
import { useEffect } from 'react';
import { THEME_STORAGE_KEY } from '@/lib/theme';

const DEFAULT_VARIANT: ColorVariant = 'default-light';

export default function ColorSystemSetter({
  variant = DEFAULT_VARIANT,
}: {
  variant?: ColorVariant;
}) {
  useEffect(() => {
    const saved = localStorage.getItem(
      THEME_STORAGE_KEY,
    ) as ColorVariant | null;
    applyVariantToDOM(saved || variant);
  }, [variant]);

  return null;
}
