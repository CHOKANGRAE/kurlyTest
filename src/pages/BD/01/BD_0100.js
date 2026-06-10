import React from 'react';
import {
  Card,
  Col,
  Form,
  Row,
  Space,
  DatePicker,
  Radio,
  Button,
  Table,
  Typography,
} from 'antd';
import { SearchOutlined, DownloadOutlined } from '@ant-design/icons';
import CommonTable from '../../../components/CommonTable';

function onChange(date, dateString) {}

const BD_0100 = (props) => {
  const [value, setValue] = React.useState(2);
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const { Title } = Typography;

  const columns = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'name',
      fixed:'left',
      width: 80,
    },
    {
      title: '거래일',
      dataIndex: 'day',
      key: 'day',
      fixed:'left',
      width: 120,
    },
    {
      title: '결제사',
      dataIndex: 'company',
      key: 'company',
      fixed:'left',
      width: 150,
    },
    {
      title: '컬리',
      children: [
        {
          title: '건수',
          dataIndex: 'numCase',
          key: 'numCase',
          width: 100,
        },
        {
          title: '결제금액',
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: '결제사',
      children: [
        {
          title: '건수',
          dataIndex: 'numCase2',
          key: 'numCase2',
          width: 100,
        },
        {
          title: '결제금액',
          dataIndex: 'payment2',
          key: 'payment2',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: '불일치 내역',
      children: [
        {
          title: '불일치 건수',
          dataIndex: 'numCaseDis',
          key: 'numCaseDis',
          width: 100,
        },
        {
          title: '결제금액 차액',
          dataIndex: 'diffPayment',
          key: 'diffPayment',
          align: 'right',
          width: 150,
        },
      ],
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '2',
      num: '2',
      day: '2021-07-01',
      company: '네이버',
      numCase: '100',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-10,000',
    },
    {
      key: '3',
      num: '3',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1000',
      payment1: '30',
      numCase2: '1000',
      payment2: '100',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -12
        </a>
      ),
      diffPayment: '-60',
    },
    {
      key: '4',
      num: '4',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '15',
      payment1: '35',
      numCase2: '12',
      payment2: '10',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -3322
        </a>
      ),
      diffPayment: '-650',
    },
    {
      key: '5',
      num: '5',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '154',
      payment1: '3,500',
      numCase2: '135',
      payment2: '1,000',
      numCaseDis: (
        <a href="#" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          className="linkTxt"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          <span className="hide">
            
          </span>
          -274
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '6',
      num: '6',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="/BD_0101" target="_blank"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(event) =>{
            event.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              '_blank',
              'width=800, height=600'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '7',
      num: '7',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '8',
      num: '8',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '9',
      num: '9',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600, top=150, left=150'
            )}
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
    {
      key: '10',
      num: '10',
      day: '2021-07-01',
      company: 'LG CNS',
      numCase: '1',
      payment1: '3,500',
      numCase2: '1',
      payment2: '10,000',
      numCaseDis: (
        <a
          href="#"
          className="linkTxt" title="채권 거래대사 불일치 내역 페이지로 가기 (새 창 열림)"
          onClick={(e) =>{
            e.preventDefault();
            window.open(
              'BD_0101',
              '채권 거래대사 불일치내역',
              'width=800, height=600'
            )
          }
          }
        >
          -2
        </a>
      ),
      diffPayment: '-6,500',
    },
  ];

  const columns2 = [
    {
      title: '번호',
      dataIndex: 'num',
      key: 'name',
      fixed:'left',
      width: 80,
    },
    {
      title: '거래일',
      dataIndex: 'day',
      key: 'day',
      fixed:'left',
      width: 120,
    },
    {
      title: '결제사',
      dataIndex: 'company',
      key: 'company',
      fixed:'left',
      width: 150,
    },
    {
      title: '주문번호',
      dataIndex: 'orderNum',
      key: 'orderNum',
      width: 150,
    },
    {
      title: '거래구분',
      dataIndex: 'orderCase',
      key: 'orderCase',
      width: 80,
    },
    {
      title: '원거래번호',
      dataIndex: 'dealNum',
      key: 'dealNum',
      width: 150,
    },
    {
      title: '거래번호',
      dataIndex: 'caseNum',
      key: 'caseNum',
      width: 150,
    },
    {
      title: '컬리',
      children: [
        {
          title: '결제금액',
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: '결제사',
      children: [
        {
          title: '결제금액',
          dataIndex: 'payment2',
          key: 'payment2',
          align: 'right',
          width: 150,
        },
      ],
    },
    {
      title: '차액',
      children: [
        {
          title: '결제금액',
          dataIndex: 'payment3',
          key: 'payment3',
          align: 'right',
          width: 150,
        },
      ],
    },
  ];

  const data2 = [
    {
      key: '1',
      num: '1',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16,500',
    },
    {
      key: '2',
      num: '2',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '1',
      orderCase: '승인',
      dealNum: '1',
      caseNum: '1',
      payment1: '3',
      payment2: '2',
      payment3: '-1',
    },
    {
      key: '3',
      num: '3',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16',
    },
    {
      key: '4',
      num: '4',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16,500',
    },
    {
      key: '5',
      num: '5',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16,500',
    },
    {
      key: '6',
      num: '6',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16,500',
    },
    {
      key: '7',
      num: '7',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '145',
      caseNum: '145',
      payment1: '35,000',
      payment2: '200,000',
      payment3: '-160,500',
    },
    {
      key: '8',
      num: '8',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12345',
      orderCase: '승인',
      dealNum: '12345',
      caseNum: '12345',
      payment1: '3,500',
      payment2: '20,000',
      payment3: '-16,500',
    },
    {
      key: '9',
      num: '9',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '12',
      orderCase: '승인',
      dealNum: '12',
      caseNum: '12',
      payment1: '3',
      payment2: '20',
      payment3: '-16',
    },
    {
      key: '10',
      num: '10',
      day: '2021-07-01',
      company: 'LG CNS',
      orderNum: '1245',
      orderCase: '',
      dealNum: '1245',
      caseNum: '1245',
      payment1: '300',
      payment2: '2,000',
      payment3: '-10,000',
    },
  ];

  return (
    <div>
      <Form>
        <Card>
          <Row>
            <Col>
              <Title level={2} className="sub-tit">조회조건</Title>
            </Col>
          </Row>
          <Row>
            <Col flex={'auto'}>
              <Space>
                <Form.Item label={'기준일'} style={{ marginRight: 22 }}>
                  <DatePicker onChange={onChange} title={'기준일 입력예시 예)2021-07-03'} placeholder={'2021-07-03'}/>
                </Form.Item>
                <Form.Item label={'구분'}>
                  <Radio.Group onChange={onChange} value={value}>
                    <Radio value={1}>전체</Radio>
                    <Radio value={2}>불일치내역</Radio>
                  </Radio.Group>
                </Form.Item>
              </Space>
            </Col>
            <Col style={{ marginTop: 31 }}>
              <Space>
                <Button type="default">선택 초기화</Button>
                <Button type="primary" icon={<SearchOutlined />}>
                  조회
                </Button>
              </Space>
            </Col>
          </Row>
        </Card>
      </Form>

      <Card className="table-area">
        <CommonTable
          columns={columns}
          data={data}
          showDate
          unit
          tradeTitle={'거래일'}
          lookUpTitle={'조회일'}
          tradeDate={'2015-04-30'}
          lookupDate={'2020-03-20'}
          tableTitle={'채권 거래대사 요약'}
        >
          <Button
            type="primary"
            style={{ fontWeight: 300 }}
            onClick={() => confirm('거래대사를 확인완료 처리 하시겠습니까?')}
          >
            확인완료
          </Button>

          <Button
            type="default"
            onClick={() => {
              window.open(
                'BD_0103',
                '작업이력 상세내역 ',
                'width=800, height=600, top=150, left=150'
              )
            }
            }
          >
            작업이력보기<span className="hide">헤당 페이지로 가기 (새 창 열림)</span>
          </Button>
        </CommonTable>

        <CommonTable
          columns={columns2}
          data={data2}
          tableTitle={'거래대사 불일치 상세내역'}
        >
          <Button
            className="btn-down"
            type="primary"
            icon={<DownloadOutlined />}
            onClick={() =>
              confirm(
                '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 "일매출대사_210701_210703_01.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’ 에서 확인 가능합니다.',
              )
            }
          >
            액셀 다운로드
          </Button>
        </CommonTable>
      </Card>
    </div>
  );
};

export default BD_0100;
