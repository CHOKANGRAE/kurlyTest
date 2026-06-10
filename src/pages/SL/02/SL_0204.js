import React from 'react';
import { Button, Col, Input, Row, Select, Typography, Space } from 'antd';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import CommonTable from '../../../components/CommonTable';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import Form from 'antd/lib/form/Form';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';

const columns = [
  {
    title: '번호',
    dataIndex: 'date',
    key: 'date',
    width: 80,
    fixed: 'left',
  },
  {
    title: '주문번호',
    dataIndex: 'orderNumber',
    key: 'orderNumber',
    width: 150,
    fixed: 'left',
    render: (r) => (
      <a
        href="#"
        title="해당 페이지로 가기 (새 창 열림)"
        className="linkTxt"
        onClick={(e) => {e.preventDefault();
          window.open(
            'SL_0206',
            '주문번호별 상품 상세내역','width=800, height=600, top=150, left=150'
          )}
        }
      >
        {r}
      </a>
    ),
  },
  {
    title: '거래번호',
    dataIndex: 'tradeNumber',
    key: 'tradeNumber',
    width: 150,
    fixed:'left',
    render: (r) => (
      <a
        href="#"
        title="해당 페이지로 가기 (새 창 열림)"
        className="linkTxt"
        onClick={(e) => {e.preventDefault();
          window.open(
            'SL_0207',
            '거래번호별 상품 상세내역','width=800, height=600, top=150, left=150'
          )}
        }
      >
        {r}
      </a>
    ),
  },
  {
    title: '원거래번호',
    dataIndex: 'originTradeNum',
    key: 'originTradeNum',
    width: 150,
  },
  {
    title: '결제사',
    dataIndex: 'payCompany',
    key: 'payCompany',
    width: 150,
  },
  {
    title: '결제수단',
    dataIndex: 'payWay',
    key: 'payWay',
    width: 120,
  },
  {
    title: '거래구분',
    dataIndex: 'tradeState',
    key: 'tradeState',
    width: 80,
  },
  {
    title: '주문일시',
    dataIndex: 'orderDate',
    key: 'orderDate',
    width: 150,
  },
  {
    title: '거래일시',
    dataIndex: 'tradeDate',
    key: 'tradeDate',
    width: 150,
  },
  {
    title: '배송완료일시',
    dataIndex: 'deliveryDate',
    key: 'deliveryDate',
    width: 150,
  },
  {
    title: '배송구분',
    dataIndex: 'deliveryDivision',
    key: 'deliveryDivision',
    width: 100,
  },
  {
    title: '배송상태',
    dataIndex: 'deliveryState',
    key: 'deliveryState',
    width: 100,
  },
  {
    title: '상품수량',
    dataIndex: 'productCount',
    key: 'productCount',
    width: 80,
  },
  {
    title: '상품금액',
    dataIndex: 'productPrice',
    key: 'productPrice',
    width: 150,
    align: 'right',
  },
  {
    title: '상품할인',
    dataIndex: 'productDiscount',
    key: 'productDiscount',
    width: 150,
    align: 'right',
  },
  {
    title: '쿠폰할인',
    dataIndex: 'couponeDiscount',
    key: 'couponeDiscount',
    width: 150,
    align: 'right',
  },
  {
    title: '회원할인',
    dataIndex: 'userDiscount',
    key: 'userDiscount',
    width: 150,
    align: 'right',
  },
  {
    title: '적립금사용',
    dataIndex: 'usePoint',
    key: 'usePoint',
    width: 150,
    align: 'right',
  },
  {
    title: '적립금발생',
    dataIndex: 'savePoint',
    key: 'savePoint',
    width: 150,
    align: 'right',
  },
  {
    title: '배송비',
    dataIndex: 'deliveryPrice',
    key: 'deliveryPrice',
    width: 150,
    align: 'right',
  },
  {
    title: '배송비할인',
    dataIndex: 'deliveryDiscount',
    key: 'deliveryDiscount',
    width: 150,
    align: 'right',
  },
  {
    title: '결제금액',
    dataIndex: 'payPrice',
    key: 'payPrice',
    width: 150,
    align: 'right',
  },
  {
    title: '과세공급가',
    dataIndex: 'taxationPrice',
    key: 'taxationPrice',
    width: 150,
    align: 'right',
  },
  {
    title: '면세공급가',
    dataIndex: 'taxFreePrice',
    key: 'taxFreePrice',
    width: 150,
    align: 'right',
  },
  {
    title: '세액',
    dataIndex: 'taxAmount',
    key: 'taxAmount',
    width: 150,
    align: 'right',
  },
  {
    title: 'CC(센터코드)',
    dataIndex: 'centerCode',
    key: 'centerCode',
    width: 100,
  },
  {
    title: '일마감상태',
    dataIndex: 'progressState',
    key: 'progressState',
    width: 100,
  },
];

const data = [
  {
    key: '1',
    date: '1',
    orderNumber: '12345678912',
    tradeNumber: '3002123123132',
    originTradeNum: '456789123456',
    payCompany: '삼성',
    payWay: '네이버포인트',
    tradeState: '진행중',
    orderDate: '2020-01-23 21:45:59',
    tradeDate: '2020-01-23 21:45:59',
    deliveryDate: '2020-01-23 21:45:59',
    deliveryDivision: '샛별배송',
    deliveryState: '배송완료',
    productCount: '1',
    productPrice: '999,999,999,999',
    productDiscount: '999,999,999,999',
    couponeDiscount: '999,999,999,999',
    userDiscount: '999,999,999,999',
    usePoint: '999,999,999,999',
    savePoint: '999,999,999,999',
    deliveryPrice: '999,999,999,999',
    deliveryDiscount: '999,999,999,999',
    payPrice: '999,999,999,999',
    taxationPrice: '999,999,999,999',
    taxFreePrice: '999,999,999,999',
    taxAmount: '999,999,999,999',
    centerCode: 'CC01',
    progressState: '완료',
  },
];

const SL_0204 = () => {
  return (
    <div
      className={'basic-layout, popup'}
      
    >
      <div>
        <NewWindowTitle title="정산구분명" subTitle="일매출마감 상세내역" />
        <section className="search-form">
          <Form>
            <Row>
              <Typography.Title level={2} className="sub-tit">
                조회조건
              </Typography.Title>
            </Row>
            <Row >
              <Col style={{marginRight: 30}}>
              <b style={{ fontWeight: 500, lineHeight: 1.43 }}>결제사/결제수단</b>
              <div style={{ marginTop: 10, marginBottom: 10 }}>
                <Select defaultValue="전체" style={{ marginRight: 5 }}>
                  <Select.Option value={1}>1</Select.Option>
                  <Select.Option value={2}>2</Select.Option>
                </Select>
                <Select defaultValue="전체" style={{ marginRight: 5 }}>
                  <Select.Option value={1}>1</Select.Option>
                  <Select.Option value={2}>1</Select.Option>
                </Select>
            </div>
              </Col>
            <Col style={{marginRight: 30}}>
              <b style={{ fontWeight: 500, lineHeight: 1.43 }}>배송구분</b>
              <div style={{ marginTop: 10, marginBottom: 10 }}>
              <Select defaultValue="전체" style={{ marginRight: 5 }}>
                <Select.Option value={1}>1</Select.Option>
                <Select.Option value={2}>2</Select.Option>
              </Select>
              </div>
            </Col>
            <Col>
              <b style={{ fontWeight: 500, lineHeight: 1.43 }}>센터코드</b>
              <div style={{ marginTop: 10, marginBottom: 10 }}>
                <Select defaultValue="전체" style={{ marginRight: 5 }}>
                  <Select.Option value={1}>1</Select.Option>
                  <Select.Option value={2}>2</Select.Option>
                </Select>
                </div>
            </Col>
            </Row>

            
            <NewWindowSearch>
              <Select />
            </NewWindowSearch>
          </Form>
        </section>

        <section className="table-area">
          <CommonTable
            columns={columns}
            data={data}
            pagination
            unit
            showDate
            lookUpTitle="조회일"
            lookupDate="2020-20-20"
            tradeTitle="마감일"
            tradeDate="2020-20-20"
            tableTitle="일매출마감 상세내역"
          >
            <Button
              className="mgl-10"
              type={'black'}
              icon={<DownloadOutlined />}
            >
              엑셀 다운로드
            </Button>
          </CommonTable>
        </section>
      </div>
    </div>
  );
};

export default SL_0204;
