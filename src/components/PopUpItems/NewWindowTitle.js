import React from 'react';

const NewWindowTitle = ({ title, subTitle }) => {
  return (
    <h1
      style={{
        textAlign: 'center',
        textDecoration: 'underline',
        marginBottom: 50,
      }}
    >
      <span style={{ color: '#5f0080' }}>${title}$_</span>
      {subTitle}
    </h1>
  );
};

export default NewWindowTitle;
