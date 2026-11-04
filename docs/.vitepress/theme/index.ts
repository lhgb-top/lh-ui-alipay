/**
 * 文档站主题：默认主题 + 站点样式（模拟器声明条等）
 * lh-styles.css 是净化 ACSS 的浏览器版（build-docs-styles.mjs 生成，gitignore），
 * 让模拟器 HTML 直接复用真实 lh-* 类与令牌。
 */
import DefaultTheme from 'vitepress/theme'
import './lh-styles.css'
import './style.css'

export default DefaultTheme
