import React from 'react';
import ArticleViewer, { type ArticleViewerProps } from '../components/ArticleViewer';

/**
 * ArticlePage component wrapping the modular ArticleViewer.
 */
export const ArticlePage: React.FC<ArticleViewerProps> = (props) => {
  return <ArticleViewer {...props} />;
};

export default ArticlePage;
