import React from 'react';
import { Button, Col, Form, Input, Row, Radio } from 'antd';
import { UserOutlined} from '@ant-design/icons';

const MB_0102 = () => {
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const [value, setValue] = React.useState(1);

  return (
    <div className={'login-container'}>
      <img src={'/img/login_logo.png'} className={'brand'} />
      <h1>
        <small>비밀번호 찾기</small>
      </h1>

      <div className={'form'}>
        <Form>
            <div>
                <Form.Item
                    name={'username'}
                    rules={[{ required: true }]}
                    hasFeedback
                    label={'아이디'}
                >
                    <Input
                    placeholder={'사용자 ID 입력'}
                    prefix={<UserOutlined style={{ fontSize: 16 }} />}
                    suffix={<div style={{ width: 12, height: 12 }} />
                    }
                    />
                </Form.Item>
                <Form.Item label={'아이디 확인채널'} className="formRadio">
                    <Radio.Group onChange={onChange} value={value}>
                        <Radio value={1}>Slack</Radio>
                        <Radio value={2}>e-mail</Radio>
                    </Radio.Group>
                </Form.Item>
            </div>
          <footer className="footBtn">
            <Row>
              <Col>
              <Button block type={'primary'} htmlType={'submit'} className="mb10">
              임시비밀번호 발송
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

export default MB_0102;
