import React from 'react';
import { Button, Checkbox, Col, Form, Input, Row } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useDispatch } from 'react-redux';
import { setPrincipal } from '../../../data/auth';

const MB_0100 = () => {
  const dispatch = useDispatch();
  const handleSubmit = async (data) => {
    dispatch(setPrincipal(data));
    // alert('로그인 시도');
  };

  return (
    <div className={'login-container'}>
      <img src={'/img/login_logo.png'} className={'brand'} />
      <h1>
        <span>마켓컬리 결제·정산시스템</span> 관리자 로그인 페이지입니다.
        <small>로그인 후 이용하실 수 있습니다.</small>
      </h1>

      <div className={'form'}>
        <Form onFinish={handleSubmit}>
          <div>
            <Form.Item
              name={'username'}
              rules={[{ required: true }]}
              hasFeedback
              label={'아이디'}
            >
              <Input
                placeholder={'아이디'}
                prefix={<UserOutlined style={{ fontSize: 16 }} />}
                suffix={<div style={{ width: 12, height: 12 }} />}
              />
            </Form.Item>
            <Form.Item
              name={'password'}
              rules={[{ required: true }]}
              hasFeedback
              label={'비밀번호'}
            >
              <Input.Password
                placeholder={'비밀번호'}
                prefix={<LockOutlined style={{ fontSize: 16 }} />}
              />
            </Form.Item>
            <Button block type={'primary'} htmlType={'submit'}>
              로그인
            </Button>
          </div>
          <footer>
            <Row>
              <Col>
                <Checkbox>아이디 저장</Checkbox>
              </Col>
              <Col flex={'auto'} className={'quick-menu'}>
                <ul>
                  <li>
                    <a href="#" title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('MB_0101', '아이디 찾기', 'width=800, height=600, top=150, left=150')}}>아이디 찾기</a>
                  </li>
                  <li>
                  <a href="#" title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('MB_0102', '비밀번호 찾기', 'width=800, height=600, top=150, left=150')}}>비밀번호 찾기</a>
                  </li>
                </ul>
              </Col>
            </Row>
          </footer>
        </Form>
      </div>
    </div>
  );
};

export default MB_0100;
