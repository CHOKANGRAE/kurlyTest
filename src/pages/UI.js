import React from 'react';
import {
  Button,
  Card,
  Checkbox,
  Col,
  DatePicker,
  Form,
  Input,
  Pagination,
  Radio,
  Row,
  Select,
  Space,
  Table,
  Tag,
} from 'antd';
import moment from 'moment';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';

const { Column, ColumnGroup } = Table;

const data = [
  {
    key: '1',
    firstName: 'John',
    lastName: 'Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    firstName: 'Jim',
    lastName: 'Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['loser'],
  },
  {
    key: '3',
    firstName: 'Joe',
    lastName: 'Black',
    age: 32,
    address: 'Sidney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
];

const UI = (props) => (
  <div className="App">
    <Form>
      <Row gutter={[20, 20]}>
        <Col xs={6}>
          <Card title={'06. Select Box'}>
            <Form.Item>
              <Select style={{ width: 200 }} placeholder={'placeholder'}>
                <Select.Option value={1}>주문번호</Select.Option>
                <Select.Option value={2}>거래번호</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <DatePicker />
            </Form.Item>
            <Form.Item>
              <DatePicker value={moment('2021-07-01')} disabled />
            </Form.Item>
          </Card>
        </Col>
        <Col xs={6}>
          <Card title={'07. Input Box'}>
            <Form.Item>
              <Input
                allowClear
                placeholder={'최소 6자 ~ 최대 20자 (영문,숫자,특수문자 가능)'}
              />
            </Form.Item>
            <Form.Item validateStatus="error">
              <Input value={'asdf'} allowClear />
            </Form.Item>
            <Form.Item validateStatus="error">
              <Input disabled allowClear />
            </Form.Item>
          </Card>
        </Col>
        <Col xs={6}>
          <Card title={'08. Check Box & Radio'}>
            <Form.Item>
              <Checkbox>기본</Checkbox>
              <Checkbox checked>선택</Checkbox>
              <Checkbox checked disabled>
                비활성
              </Checkbox>
            </Form.Item>
            <Form.Item>
              <Radio>기본</Radio>
              <Radio checked>선택</Radio>
              <Radio checked disabled>
                비활성
              </Radio>
            </Form.Item>
          </Card>
        </Col>
        <Col xs={12}>
          <Card title={'09. Paging'}>
            <Pagination total={100} showSizeChanger={false} current={1} />
          </Card>
        </Col>
        <Col xs={12}>
          <Card title={'10. Button'}>
            <Button>일반</Button>
            {'  '}
            <Button type={'primary'} icon={<SearchOutlined />}>
              강조
            </Button>
            {'  '}
            <Button type={'black'} icon={<DownloadOutlined />}>
              엑셀 다운로드
            </Button>
            {'  '}
            <Button disabled>비활성</Button>
            {'  '}
            <Button size={'small'}>확인</Button>
          </Card>
        </Col>
        <Col xs={24}>
          <Card title={'11. Table'}>
            <Table dataSource={data} bordered>
              <ColumnGroup title="Name">
                <Column
                  title="First Name"
                  dataIndex="firstName"
                  key="firstName"
                />
                <Column title="Last Name" dataIndex="lastName" key="lastName" />
              </ColumnGroup>
              <Column title="Age" dataIndex="age" key="age" />
              <Column title="Address" dataIndex="address" key="address" />
              <Column
                title="Tags"
                dataIndex="tags"
                key="tags"
                render={(tags) => (
                  <>
                    {tags.map((tag) => (
                      <Tag color="blue" key={tag}>
                        {tag}
                      </Tag>
                    ))}
                  </>
                )}
              />
              <Column
                title="Action"
                key="action"
                render={(text, record) => (
                  <Space size="middle">
                    <a>Invite {record.lastName}</a>
                    <a>Delete</a>
                  </Space>
                )}
              />
            </Table>
          </Card>
        </Col>
      </Row>
    </Form>
  </div>
);

export default UI;
