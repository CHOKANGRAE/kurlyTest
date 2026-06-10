import React from 'react';
import { Card, Col, Input, Row, Space, Form, Typography } from 'antd';
import { DatePicker } from 'antd';
import { Select } from 'antd';
import { Checkbox } from 'antd';
import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import { Table } from 'antd';
import CommonTable from '../../../components/CommonTable';

function onChange(checkedValues) {}

const SL_0100 = (props) => {
  const columns = [
    {
      title: '일자',
      dataIndex: 'date',
      key: 'date',
      fixed: 'left',
      width: 120,
      render: (_, __, index) => {
        const obj = {
          children: '2017.02.03',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 6;
        }
        return obj;
      },
    },
    {
      title: '정산구분',
      colSpan: 2,
      fixed: 'left',
      width: 80,
      render: (_, __, index) => {
        const obj = {
          children: '주문',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 3;
        }
        if (index === 3) {
          obj.children = '대량주문',
          obj.props.rowSpan = 3;
        }
        return obj;
      },
    },
    {
      colSpan: 0,
      fixed: 'left',
      width: 100,
      render: (_, __, index) => {
        if (index % 3 === 0) {
          return '배송완료';
        }
        if (index % 3 === 1) {
          return '배송후취소';
        }
        return '배송전';
      },
    },
    {
      title: '결제예정마감내역',
      children: [
        {
          title: '건수',
          dataIndex: 'count',
          key: 'count',
          width: 100,
        },
        {
          title: '결제금액',
          dataIndex: 'payPrice',
          key: 'payPrice',
          width: 150,
          align: 'right',
        },
      ],
    },
    {
      title: '컬리 주문집계',
      children: [
        {
          title: '건수',
          dataIndex: 'orderCount',
          key: 'orderCount',
          width: 100,
        },
        {
          title: '결제금액',
          dataIndex: 'orderPrice',
          key: 'orderPrice',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: '불일치내역',
      children: [
        {
          title: '건수',
          dataIndex: 'historyCount',
          key: 'historyCount',
          width: 100,
          render: (i, row) => (
            <a href="#" className="linkTxt" onClick={(e) => {e.preventDefault(); window.open('SL_0103','팝업창', 'width=800, height=600, top=150, left=150')}}>
              {i}
            </a>
          ),
        },
        {
          title: '결제금액',
          dataIndex: 'historyPrice',
          key: 'historyPrice',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: 'raw DB 다운로드',
      dataIndex: 'DB',
      key: 'DB',
      render: () => (
        <Button className="mgl-10" type={'black'} icon={<DownloadOutlined />}>
          엑셀 다운로드
        </Button>
      ),
      width: 245
    },

    {
      title: '대사확인',
      dataIndex: 'check',
      key: 'check',
      width: 100,
      render: () => <Button className="ant-button-small">확인</Button>
    },
  ];

  const data = [
    {
      key: '1',
      date: '1',
      count: '100,000',
      payPrice: '10,000,000,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '50,000',
    },
    {
      key: '2',
      date: '2',
      count: '1',
      payPrice: '10,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '30,000',
    },
    {
      key: '3',
      date: '3',
      count: '1',
      payPrice: '10,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '30,000',
    },
    {
      key: '4',
      date: '4',
      count: '1',
      payPrice: '10,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '30,000',
    },
    {
      key: '5',
      date: '5',
      count: '1',
      payPrice: '10,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '30,000',
    },
    {
      key: '6',
      date: '6',
      count: '1',
      payPrice: '10,000',
      historyCount: '3',
      orderCount: '100',
      orderPrice: '100,000',
      historyPrice: '30,000',
    },
  ];

  const options = ['전체', '배송완료', '배송후취소', '배송전', '대량주문', '주문서복원'];

  return (
    <>
      <Card>
      <Typography.Title level={2} className="sub-tit">
          조회조건
        </Typography.Title>
        <Form>
          <Row>
            <Col style={{ marginBottom: 20 }}>
              <Space>
                <Form.Item label={'기준일'}>
                  <DatePicker placeholder="2021-04-14"/>
                </Form.Item>
              </Space>
            </Col>
          </Row>

          <div className="align-bottom">
            <Form.Item label={'마감대상구분'}>
              <Checkbox.Group options={options} defaultValue={['전체', '배송완료', '배송후취소', '배송전', '대량주문', '주문서복원']} onChange={onChange} disabled />
            </Form.Item>
            <div className="btn-box sort-end">
              <Button
                className="mgl-10"
                type="primary"
                icon={<SearchOutlined />}
              >
                집계
              </Button>
            </div>
          </div>
        </Form>
      </Card>
      <Card className="table-area">
        <CommonTable
          columns={columns}
          data={data}
          unit
          pagination
          tableTitle="일매출 대사"
          tradeTitle="거래일"
          tradeDate="2020-20-20"
          lookUpTitle="조회일"
          lookupDate="2020-20-2020"
          showDate
        >
          <Button
            type="default"
            onClick={() =>
              window.open(
                'SL_0104',
                '작업이력 상세내역 ',
                'width=800, height=600'
              )
            }
          >
            작업이력보기<span className="hide">헤당 페이지로 가기 (새 창 열림)</span>
          </Button>
          <Button className="mgl-10" type={'black'} icon={<DownloadOutlined />}>
            엑셀 다운로드
          </Button>
        </CommonTable>
      </Card>
    </>
  );
};

export default SL_0100;
