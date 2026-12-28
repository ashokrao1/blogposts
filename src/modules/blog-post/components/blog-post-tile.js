import React, { PureComponent } from 'react';

class BlogTile extends PureComponent {

    //move this to util
    truncate(str, len) {
        const text = typeof str === 'string' ? str : '';
        return (text.length > len) ? text.slice(0, Math.max(0, len - 3)) + '...' : text;
    }

    render() {
        const { title,
            body,
            category,
            showImage,
            showBody
        } = this.props;

        return (
            <div className='blogTile'>
                {showImage ? <div className='image-ph'></div> : null}
                <div className='tile-content'>
                <label> {category} </label>
                <div><h2>{title}</h2></div>
                <label>{new Date().toLocaleDateString('en-US',  {day: 'numeric', month: 'short', year: 'numeric' })}</label>
                {showBody ? <div><p>{this.truncate(body, 100)}</p></div> : null}
                <button type='button'>Read more</button>
                </div>
                
            </div>
        );
      
    }
}

export default BlogTile;