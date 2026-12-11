import { useData, type Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { h, onMounted, watch } from 'vue';

import './style.css';

export default {
  extends: DefaultTheme,

  setup() {
    const { isDark } = useData();

    const callback = (dark: boolean) => {
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1b1b1f' : '#1d97f1');
    };

    onMounted(() => {
      watch(isDark, callback, { immediate: true });
    });
  },

  Layout: () => {
    return h(DefaultTheme.Layout, null, {});
  },

  enhanceApp({ app, router, siteData }) {},
} satisfies Theme;
