import { all, fork } from 'redux-saga/effects';

import watchGetBlogPost from './modules/blog-post/blog-post-saga';

  function* mainSaga() {
    yield all([
      fork(watchGetBlogPost)
    ]);
  }
  
  export default mainSaga;