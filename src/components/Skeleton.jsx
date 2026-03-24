import React from 'react';

const Skeleton = ({ width, height, borderRadius = '0.5rem', marginBottom = '0', className = '' }) => {
    return (
        <div
            className={`skeleton-loader ${className}`}
            style={{
                width: width || '100%',
                height: height || '20px',
                borderRadius,
                marginBottom,
                background: 'linear-gradient(90deg, var(--surface) 25%, var(--border) 50%, var(--surface) 75%)',
                backgroundSize: '200% 100%',
                animation: 'skeleton-loading 1.5s infinite linear'
            }}
        />
    );
};

export default Skeleton;
