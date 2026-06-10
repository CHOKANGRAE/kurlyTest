import React from 'react';
import { Card, Col, Row, Space, Form, Typography } from 'antd';
import { DatePicker } from 'antd';
import { Checkbox } from 'antd';
import { Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';
import { DownloadOutlined } from '@ant-design/icons';
import CommonTable from '../../../components/CommonTable';

function onChange(checkedValues) {}

const SL_0300 = (props) => {
  const options = ['전체', '배송완료', '배송후취소', '배송전', '대량주문', '주문서복원', '재주문'];
  const columns = [
    {
      title: '월',
      dataIndex: 'date',
      key: 'date',
      fixed: 'left',
      width: 100,
      render: (_, __, index) => {
        const obj = {
          children: '2017-02',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 9;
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
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 3;
          obj.children = '주문';
        }
        if (index === 3) {
          obj.props.rowSpan = 3;
          obj.children = '대량주문';
        }
        if (index === 6) {
          obj.props.rowSpan = 3;
          obj.children = '재주문';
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
      title: '주문건수',
      key: 'orderCount',
      dataIndex: 'orderCount',
      width: 100,
    },
    {
      title: '상품금액',
      key: 'productPrice',
      dataIndex: 'productPrice',
      width: 150,
      align: 'right',
    },
    {
      title: '상품할인',
      key: 'productDiscount',
      dataIndex: 'productDiscount',
      width: 150,
      align: 'right',
    },
    {
      title: '쿠폰할인',
      key: 'couponeDiscount',
      dataIndex: 'couponeDiscount',
      width: 150,
      align: 'right',
    },
    {
      title: '회원할인',
      key: 'accountDiscount',
      dataIndex: 'accountDiscount',
      width: 150,
      align: 'right',
    },
    {
      title: '적립금사용',
      key: 'usePoint',
      dataIndex: 'usePoint',
      width: 150,
      align: 'right',
    },
    {
      title: '발생적립금',
      key: 'savePoint',
      dataIndex: 'savePoint',
      width: 150,
      align: 'right',
    },
    {
      title: '배송비',
      key: 'transePrice',
      dataIndex: 'transePrice',
      width: 150,
      align: 'right',
    },
    {
      title: '배송비할인',
      key: 'transeDiscount',
      dataIndex: 'transeDiscount',
      width: 150,
      align: 'right',
    },
    {
      title: '결제금액',
      children: [
        {
          title: '과세공급가',
          key: 'payPrice1',
          dataIndex: 'payPrice1',
          width: 150,
          align: 'right',
        },
        {
          title: '면세공급가',
          key: 'payPrice2',
          dataIndex: 'payPrice2',
          width: 150,
          align: 'right',
        },
        {
          title: '세액',
          key: 'payPrice3',
          dataIndex: 'payPrice3',
          width: 150,
          align: 'right',
        },
        {
          title: '결제금액',
          key: 'payPrice4',
          dataIndex: 'payPrice4',
          width: 150,
          align: 'right',
          render: (i, row) => (
            <a
              href="#"
              className="linkTxt"
              type="default"
              onClick={(e) => {e.preventDefault();
                window.open(
                  'SL_0302',
                  '작업이력 상세내역 ',
                  'width=800, height=600, top=150, left=150'
                )}
              }
            >
              {i}
            </a>
          ),
        },
      ],
    },
    {
      title: '월매출마감금액',
      dataIndex: 'dayLastPrice',
      key: 'dayLastPrice',
      width: 150,
      align: 'right',
      render: (i, row) => (
        <a
          href="#"
          className="linkTxt"
            type="default"
          onClick={(e) => {e.preventDefault();
            window.open(
              'SL_0304',
              '작업이력 상세내역 ',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          {i}
        </a>
      ),
    },

    {
      title: '메모',
      dataIndex: 'check',
      key: 'check',
      width: 100,
      render: () => <a href="#" className="state btn_purple" title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('SL_0306','월마감 상세조회 ','width=800, height=600, top=150, left=150')}}>상세보기</a>,
    },

    {
      title: '마감',
      dataIndex: 'check2',
      key: 'check2',
      width: 100,
      render: () => <Button className="ant-button-small">마감</Button>,
    },
  ];

  const data = [
    {
      key: '1',
      orderCount: '1',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '50,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '2',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '3',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '4',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '5',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '6',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '7',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '8',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
    {
      key: '9',
      productPrice: '1',
      productDiscount: '10,000',
      couponeDiscount: '3',
      accountDiscount: '100',
      usePoint: '100,000',
      savePoint: '30,000',
      transePrice: '25,000',
      transeDiscount: '10,000',
      payPrice1: '121212',
      payPrice2: '232323',
      payPrice3: '343434',
      payPrice4: '454545',
      dayLastPrice: '12,000',
    },
  ];

  console.log('window.innerWidth', window.innerWidth);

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
                            <DatePicker picker="year" style={{marginRight:3}}/>~
                            <DatePicker picker="month" style={{marginLeft:3}}/>
                </Form.Item>
              </Space>
            </Col>
          </Row>

          <div className="align-bottom">
            <Form.Item label={'마감대상구분'}>
            <Checkbox.Group options={options} defaultValue={['전체', '배송완료', '배송후취소', '배송전', '대량주문', '주문서복원', '재주문']} onChange={onChange} disabled />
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
          tableTitle="월매출 마감"
          tradeTitle="마감일"
          tradeDate="2020-20"
          lookUpTitle="조회일"
          lookupDate="2020-20-20"
          showDate
        >
          <Button className="default" type={'primary'}>
            마감
          </Button>
          <Button
            onClick={() =>
              window.open(
                'SL_0307',
                '작업이력 상세내역 ',
                'width=800, height=600',
              )
            }
            className="default"
          >
            작업이력보기
          </Button>
          <Button type={'black'} icon={<DownloadOutlined />}>
            엑셀 다운로드
          </Button>
        </CommonTable>
      </Card>
    </>
  );
};

export default SL_0300;
