import React from 'react';
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  Radio,
  Select,
  Table,
  Col, 
  Row, 
  Space, 
  Typography,
} from 'antd';
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import CommonTable from '../../../components/CommonTable';

function onChange(date, dateString) {}
function handleChange(value) {}

const BD_0500 = (props) => {
    const [value, setValue] = React.useState(2);
    const { Option } = Select;
    const onChange = e => {
        setValue(e.target.value);
    };
    const { Title } = Typography;

    const columns = [
        {
          title: '번호',
          dataIndex: 'num',
          key: 'name',
          fixed: 'left',
          width: 60,
        },
        {
          title: '정산일',
          dataIndex: 'day',
          key: 'day',
          width: 120,
          fixed: 'left',
        },
        {
          title: '결제사',
          dataIndex: 'company',
          key: 'company',
          fixed: 'left',
          width: 150,
        },
        {
          title: '컬리 정산내역',
          children: [
            {
              title: '건수',
              dataIndex: 'numCase',
              key: 'numCase',
              width: 100,
            },
            {
                title: '결제수단/ID',
                dataIndex: 'payment1',
                key: 'payment1',
                width: 120,
            },
            {
              title: '입금예정금액',
              dataIndex: 'payment2',
              key: 'payment2',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '입금내역조회',
          dataIndex: 'payment3',
          key: 'payment3',
          width: 120,
        },
        {
          title: '실제입금금액',
          dataIndex: 'payment4',
          key: 'payment4',
          align: 'right',
          width: 150,
        },
        {
          title: '보정처리',
          dataIndex: 'payment5',
          key: 'payment5',
          width: 100,
        },
        {
          title: '보정처리금액',
          children: [
            {
              title: '가수금',
              dataIndex: 'payment6',
              key: 'payment6',
              align: 'right',
              width: 150,
            },
            {
                title: '가지급금',
                dataIndex: 'payment7',
                key: 'payment7',
                width: 150,
                align: 'right',
            },
          ]
        },
        {
          title: '정산대사 차액',
          children: [
            {
                title: '미수채권',
                children: [
                    {
                        title: '건수차액',
                        dataIndex: 'payment8',
                        key: 'payment8',
                        align: 'right',
                        width: 150,
                    },
                    {
                        title: '수수료차액',
                        dataIndex: 'payment9',
                        key: 'payment9',
                        align: 'right',
                        width: 150,
                    },
                ]
              
            },
            {
                title: '채권회수',
                children: [
                    {
                        title: '건수차액',
                        dataIndex: 'payment10',
                        key: 'payment10',
                        align: 'right',
                        width: 150,
                    },
                    {
                        title: '수수료차액',
                        dataIndex: 'payment11',
                        key: 'payment11',
                        align: 'right',
                        width: 150,
                    },
                ]
            },
          ]
        },
        {
          title: '최종확정 마감금액',
          dataIndex: 'payment12',
          key: 'payment12',
          align: 'right',
          width: 150,
        },
        {
          title: '확정마감처리',
          dataIndex: 'payment13',
          key: 'payment13',
          width: 120,
        },
        {
          title: '확정마감상태',
          dataIndex: 'payment14',
          key: 'payment14',
          width: 120,
        },
      ];
    
      const data = [
        {
          key: '1',
          num: '1',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '2',
          num: '2',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <span className='state'>입금내역확인</span>,
          payment4: '100,000,000',
          payment5: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0503', '입금금액 불일치 금액보정', 'width=800, height=600, top=150, left=150')}>보정하기 <span className="hide">입금금액 불일치 금액보정 페이지로 가기 (새 창 열림)</span></button>,
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '3',
          num: '3',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <span className='state'>입금내역확인</span>,
          payment4: '100,000,000',
          payment5: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0503', '입금금액 불일치 금액보정', 'width=800, height=600, top=150, left=150')}>보정하기 <span className="hide">입금금액 불일치 금액보정 페이지로 가기 (새 창 열림)</span></button>,
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '4',
          num: '4',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <span className='state'>입금내역확인</span>,
          payment4: '100,000,000',
          payment5: <span className='state'>보정완료</span>,
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: <button type="button" className='state btn-purple' onClick={() => confirm('채권 확정마감 처리를 하시겠습니까?')}>확정마감</button>,
          payment14: '미완료',
        },
        {
          key: '5',
          num: '5',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <span className='state'>입금내역확인</span>,
          payment4: '100,000,000',
          payment5: <span className='state'>보정완료</span>,
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: <button type="button" className='state'>확정마감 취소</button>,
          payment14: '미완료',
        },
        {
          key: '6',
          num: '6',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '7',
          num: '7',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '8',
          num: '8',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '9',
          num: '9',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
        {
          key: '10',
          num: '10',
          day: '2021-07-01',
          company: '토스페이먼츠(주)',
          numCase: '1000',
          payment1: '신용카드',
          payment2: '1,470,000,000',
          payment3: <button type="button" className='state btn-purple' onClick={() => window.open('BD_0502', '채권 거래대사 불일치내역', 'width=800, height=600, top=150, left=150')}>입금내역조회 <span className="hide">입금내역조회 페이지로 가기 (새 창 열림)</span></button>,
          payment4: '100,000,000',
          payment5: '',
          payment6: '1,470,000,000',
          payment7: <span className="fc_purple">100,000</span>,
          payment8: '1,470,000,000',
          payment9: '1,470,000,000',
          payment10: '1,470,000,000',
          payment11: '1,470,000,000',
          payment12: '1,470,000,000',
          payment13: '',
          payment14: '미완료',
        },
      ];

    return(
        <div>
          <Form>
            <Card>
              <Row>
                <Col>
                <Title level={2} className="sub-tit">조회조건</Title>
                </Col>
              </Row>
              <Row className="select-area">
                <Col style={{marginRight:30}}>
                  <Space>
                    <Form.Item label={'기준일'}>
                      <DatePicker onChange={onChange} title={'기준일 입력예시 예)2021-07-03'} placeholder={'2021-07-03'}/>
                    </Form.Item>
                  </Space>
                </Col>
                <Col style={{marginRight:30}}>
                  <Space>
                    <Form.Item label={'결제사/결제수단'}>
                      <Space>
                        <Select defaultValue="결제사 전체" onChange={handleChange} title="검색조건샌택">
                          <Option value="1">네이버페이</Option>
                          <Option value="2">다날</Option>
                          <Option value="3">스마일페이</Option>
                          <Option value="4">차이(CHAI)</Option>
                          <Option value="5">카카오페이</Option>
                          <Option value="6">토스</Option>
                          <Option value="7">토스페이먼츠</Option>
                          <Option value="8">페이코</Option>
                        </Select>
                      </Space>
                      <Space style={{marginLeft:14}}>
                        <Select defaultValue="결제수단 전체" onChange={handleChange} disabled title="검색조건샌택">
                            <Option value="1">신용카드</Option>
                            <Option value="2">네이버페이 포인트</Option>
                            <Option value="3">계좌이체</Option>
                            {/*결제사 클릭시 결제수단 생성
                            다날 - <Option value="1">휴대폰</Option>
                            스마일페이 - <Option value="1">신용카드</Option>
                            <Option value="2">스마일캐시</Option>
                            차이(CHAI) - <Option value="1">차이머니</Option>
                            카카오페이 - <Option value="1">신용카드</Option>
                            <Option value="2">계좌이체</Option>
                            <Option value="3">카카오페이 포인트</Option>
                            토스 - <Option value="1">신용카드</Option>
                            <Option value="2">토스머니</Option>
                            토스페이먼츠 - <Option value="1">신용카드</Option>
                            페이코 - <Option value="1">신용카드</Option>
                            <Option value="2">계좌이체</Option>
                            <Option value="3">페이코 포인트</Option>
                            <Option value="4">쿠폰</Option>*/}
                        </Select>
                      </Space>
                    </Form.Item>
                  </Space>
                </Col>
                <Col flex={'1'}>
                  <Space>
                    <Form.Item label={'확정마감상태'}>
                      <Radio.Group onChange={onChange} value={value}>
                        <Radio value={1}>전체</Radio>
                        <Radio value={2}>미완료</Radio>
                        <Radio value={3}>완료</Radio>
                      </Radio.Group>
                    </Form.Item>
                  </Space>
                </Col>
                <Col style={{marginTop:31}}>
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
              tradeTitle={'정산일'}
              lookUpTitle={'조회일'}
              tradeDate={'2015-04-30'}
              lookupDate={'2020-03-20'}
              tableTitle={'일채권 확정마감'}
            >
              <Button type="primary" style={{ fontWeight:300 }} onClick={() => alert('미완료 건이 있는 경우 최종 확정마감처리가 불가합니다')}>확정마감</Button>
              <Button type="default" onClick={() =>
                  window.open(
                    'BD_0504',
                    '작업이력 상세내역 ',
                    'width=800, height=600'
                  )
                }
              >
                작업이력보기<span className="hide">헤당 페이지로 가기 (새 창 열림)</span>
                </Button>
              <Button
                className="btn-down"
                type="primary"
                icon={<DownloadOutlined />}
                onClick={() =>
                  confirm(
                    '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “일채권확정마감_210701_210701_01.csv“ 입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다',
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

export default BD_0500;
