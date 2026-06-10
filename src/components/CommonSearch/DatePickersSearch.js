import { SearchOutlined } from '@ant-design/icons';
import { Button, Col, Input, Row, Select, Space, Form } from 'antd';
import Title from 'antd/lib/skeleton/Title';
import React from 'react';
import DatePickers from '../datepickers/DatePickers';

const DatePickersSearch = () => {
  return (
    <section className="search-form">
      <Form>
        <Row>
          <Col>
            <Title level={2} className="sub-tit">
              조회조건
            </Title>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Item label={'작업일시'}>
              <DatePickers />
            </Form.Item>
          </Col>
        </Row>
        <Row className="select-area" style={{ alignItems: 'flex-end' }}>
          <Col flex={'auto'}>
            <Space style={{ alignItems: 'flex-end' }}>
              <Form.Item label={'조회조건'} style={{ marginRight: 30 }}>
                <Select
                  defaultValue="작업명"
                  
                  title="검색조건샌택"
                >
                  <Select.Option value="1">작업1</Select.Option>
                  <Select.Option value="2">작업2</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item label={'검색'}>
                <Select
                  defaultValue="작업자"
                
                  title="검색조건샌택"
                >
                  <Select.Option value="1">작업자</Select.Option>
                  <Select.Option value="2">작업내용</Select.Option>
                </Select>
              </Form.Item>
              <Input
                style={{ color: '#666', width: 300 }}
                title={'검색어를 입력해주세요.'}
              />
            </Space>
          </Col>

          <Button type="default">선택 초기화</Button>
          <Button type="primary" className="mgl-10" icon={<SearchOutlined />}>
            조회
          </Button>
        </Row>
      </Form>
    </section>
  );
};

export default DatePickersSearch;
