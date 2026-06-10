import React from 'react';
import { Button, Col, Form, Input, Row, Select, Radio } from 'antd';

function handleChange(value) {}

const MB_0101 = () => {
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const [value, setValue] = React.useState(1);

  return (
    <div className={'login-container'}>
      <img src={'/img/login_logo.png'} className={'brand'} />
      <h1>
        <small>아이디 찾기</small>
      </h1>

      <div className={'form'}>
        <Form className={'form2'}>
          <Form.Item label={'아이디 확인채널'}>
              <Radio.Group onChange={onChange} value={value}>
                <Radio value={1}>Slack</Radio>
                <Radio value={2}>e-mail</Radio>
              </Radio.Group>
          </Form.Item>
          <div className="emailForm">
            <Form.Item>
                <Input tilte="이메일 아이디를 입력하세요"/> <span>@</span>
                <Select defaultValue="kurlycorp.com" onChange={handleChange} title="검색조건샌택">
                  <Option value="1">naver.com</Option>
                </Select>
            </Form.Item>
          </div>
          <footer className="footBtn">
            <Row>
              <Col>
              <Button block type={'primary'} htmlType={'submit'} className="mb10">
              아이디 찾기
              </Button>
            </Col>
            </Row>
            <Row>
              <Col>
              <Button block type={'default'} htmlType={'submit'}>
              취소
              </Button>
              </Col>
            </Row>
          </footer>
        </Form>
      </div>
    </div>
  );
};

export default MB_0101;
