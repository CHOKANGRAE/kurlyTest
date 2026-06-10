import React from 'react';
import { Button, Input } from 'antd';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import CommonTable from '../../../components/CommonTable';
import { DownloadOutlined } from '@ant-design/icons';

const columns = [
  {
    title: '월',
    dataIndex: 'date',
    key: 'date',
    fixed: 'left',
    width: 100,
    render: (_, __, index) => {
      const obj = {
        props: {
          rowSpan: 0,
        },
      };
      if (index === 0) {
        obj.props.rowSpan = 8;
        obj.children = '2020-05-03';
      }
      return obj;
    },
  },
  {
    title: '정상구분',
    dataIndex: 'YN',
    key: 'YN',
    fixed: 'left',
    width: 120,
    render: (_, __, index) => {
      const obj = {
        props: {
          rowSpan: 0,
        },
      };
      if (index === 0) {
        obj.props.rowSpan = 8;
        obj.children = '주문 _ 배송완료';
      }
      return obj;
    },
  },
  {
    title: '결제사',
    dataIndex: 'payCompany',
    key: 'payCompany',
    width: 150,
  },
  {
    title: '거래건수',
    dataIndex: 'tradeCount',
    key: 'tradeCount',
    width: 100,
  },
  {
    title: '과세공급가',
    dataIndex: 'taxablePrice',
    key: 'taxablePrice',
    align: 'right',
    width: 150,
  },
  {
    title: '면세공급가',
    dataIndex: 'taxPrice',
    key: 'taxPrice',
    align: 'right',
    width: 150,
  },
  {
    title: '세액',
    dataIndex: 'taxAmount',
    key: 'taxAmount',
    align: 'right',
    width: 150,
  },
  {
    title: '결제금액',
    dataIndex: 'payPrice',
    key: 'payPrice',
    align: 'right',
    width: 150,
  },
];

const data = [
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '네이버페이',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '다날',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '비바퍼블리카',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '엔에이치페이코',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '엘지씨엔에스',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '차이코퍼레이션',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '카카오페이',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
  {
    key: '1',
    date: '1',
    YN: '1',
    payCompany: '토스페이먼츠',
    tradeCount: '3',
    taxablePrice: '100',
    taxPrice: '100,000',
    taxAmount: '50,000',
    payPrice: '25,000',
  },
];

const SL_0302 = () => {
  return (
    <div
      className={'basic-layout popup'}
      
    >
      <div >
        <NewWindowTitle
          title="정산구분명"
          subTitle="월매출마감 결제사별 상세내역"
        />

        <section className="table-area">
          <CommonTable
            columns={columns}
            data={data}
            unit
            showDate
            lookUpTitle="조회일"
            lookupDate="2020-20-20"
            tradeTitle="마감월"
            tradeDate="2020-20"
            tableTitle="월매출마감 상세내역"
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

export default SL_0302;
