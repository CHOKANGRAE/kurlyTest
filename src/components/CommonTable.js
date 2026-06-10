import { DownloadOutlined } from '@ant-design/icons';
import { Button, Card, Col, Row, Space, Table, Typography } from 'antd';
import React from 'react';

const CommonTable = ({
  columns,
  data,
  tradeDate,
  lookupDate,
  tableTitle,
  children,
  showDate,
  tradeTitle,
  lookUpTitle,
  pagination,
  unit,
}) => {
  return (
    <section>
      {showDate && <Typography.Title level={2} className="sub-tit">
        {tableTitle}
        </Typography.Title>}
      <Row>
        {showDate ? 
          
          <Col flex={'auto'}>
            <ul className="table-list">
              <li>
                {tradeTitle}
                <span>{tradeDate}</span>
              </li>
              <li>
                {lookUpTitle}
                <span>{lookupDate}</span>
              </li>
            </ul>
          </Col>
           :
      <Typography.Title level={2} className="sub-tit">
        {tableTitle}
      </Typography.Title>
      
        }

        <Col
          flex={'1'}
          style={{
            marginTop: showDate ? -20 : 0,
            marginBottom: !showDate && 10,
            justifyContent: 'flex-end',
          }}
        >
          <div style={{ display: 'flex', flex: 1, justifyContent: 'flex-end' }}>
            <Space>{children}</Space>
          </div>
        </Col>
        {unit && (
          <Col style={{ marginBottom: 10 }}>
            <i>(단위 : 원, 건)</i>
          </Col>
        )}
      </Row>
      <Table
        scroll={{ x: 0 }}
        className="tableA"
        columns={columns}
        dataSource={data}
        pagination={pagination ? { position: ['bottomLeft'] } : false}
        bordered
      />
    </section>
  );
};

export default CommonTable;
