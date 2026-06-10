import { SearchOutlined } from '@ant-design/icons';
import { Button, Input, Typography, Col, Row, Space, Form } from 'antd';
import React from 'react';

const NewWindowSearch = ({ children }) => {
  return (
    <>
      <b className="search-b">검색</b>
      <div style={{marginTop: 10, display: 'flex', flex: 1}}>
        <div className="input-area">
          {children}
          <Input style={{ color: '#666', marginLeft: children && 5 }} placeholder={'검색'} allowClear />
        </div>

        <Col style={{ marginLeft: 140 }}>
          <Button
            type="primary"
            icon={<SearchOutlined />}
            style={{ marginLeft: 10 }}
          >
            조회
          </Button>
        </Col>
      </div>
    </>
  );
};

export default NewWindowSearch;
