/**
 * useTheme Hook
 * Convenience hook for accessing the ThemeContext.
 * Based on: docs/specification/06_Project_Structure.md
 */

import { useThemeContext } from '../contexts/ThemeContext';

const useTheme = () => useThemeContext();

export default useTheme;
