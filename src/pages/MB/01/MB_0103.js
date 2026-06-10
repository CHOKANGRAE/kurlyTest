import React from 'react';
import { Button, Col, Form, Input, Row } from 'antd';
import { LockOutlined } from '@ant-design/icons';
import { setPrincipal } from '../../../data/auth';

const MB_0103 = () => {

  return (
    <div className={'login-container'}>
      <img src={'/img/login_logo.png'} className={'brand'} />
      <h1>
        <small>비밀번호 변경</small>
      </h1>

      <div className={'form'}>
        <Form className="form2">
            <div>
                <Row>
                    <Col>
                            <Form.Item
                            name={'password'}
                            rules={[{ required: true }]}
                            hasFeedback
                            label={'현재 비밀번호 입력'}
                            >
                            <Input.Password
                                placeholder={'현재 비밀번호 입력'}
                                prefix={<LockOutlined style={{ fontSize: 16 }} />
                            }
                            />
                            </Form.Item>
                    </Col>
                </Row>
                <Row>
                    <Col>
                            <Form.Item
                            name={'password'}
                            rules={[{ required: true }]}
                            hasFeedback
                            label={'변경 비밀번호 입력'}
                            >
                            <Input.Password
                                placeholder={'영문,숫자,특수문자 8자 ~ 최대 20자'}
                                prefix={<LockOutlined style={{ fontSize: 16 }} />
                            }
                            />
                            </Form.Item>
                    </Col>
                </Row>
                <Row>
                    <Col>
                            <Form.Item
                            name={'password'}
                            rules={[{ required: true }]}
                            hasFeedback
                            label={'변경 비밀번호 재입력'}
                            >
                            <Input.Password
                                placeholder={'영문,숫자,특수문자 8자 ~ 최대 20자'}
                                prefix={<LockOutlined style={{ fontSize: 16 }} />
                            }
                            />
                            </Form.Item>
                    </Col>
                </Row>
            </div>
          <footer className="footBtn">
            <Row>
              <Col>
              <Button block type={'primary'} htmlType={'submit'} className="mb10">
              비밀번호 변경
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

export default MB_0103;
