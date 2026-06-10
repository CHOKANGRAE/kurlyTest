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

const BD_0600 = (props) => {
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
          title: '거래월',
          dataIndex: 'month',
          key: 'month',
          width: 100,
          fixed: 'left',
        },
        {
          title: '결제사',
          dataIndex: 'company',
          key: 'company',
          width: 150,
          fixed: 'left',
        },
        {
          title: '컬리 월 거래내역',
          children: [
            {
              title: '건수',
              dataIndex: 'numCase',
              key: 'numCase',
              width: 100,
            },
            {
              title: '과세 공급가',
              dataIndex: 'payment1',
              key: 'payment1',
              align: 'right',
              width: 150,
            },
            {
              title: '면세 공급가',
              dataIndex: 'payment2',
              key: 'payment2',
              align: 'right',
              width: 150,
            },
            {
              title: '세액',
              dataIndex: 'payment3',
              key: 'payment3',
              align: 'right',
              width: 150,
            },
            {
              title: '결제금액',
              dataIndex: 'payment4',
              key: 'payment4',
              align: 'right',
              width: 150,
            },
            {
              title: '결제수단별 상세내역',
              children: [
                {
                    title: '결제수단',
                    dataIndex: 'payment5',
                    key: 'payment5',
                    width: 120,
                },
                {
                    title: '건수',
                    dataIndex: 'payment6',
                    key: 'payment6',
                    width: 100,
                },
                {
                    title: '결제금액',
                    dataIndex: 'payment7',
                    key: 'payment7',
                    align: 'right',
                    width: 150,
                },
                {
                    title: 'PG 수수료율 (%)',
                    dataIndex: 'payment8',
                    key: 'payment8',
                    width: 130,
                },
                {
                    title: 'PG 수수료 공급가액',
                    dataIndex: 'payment9',
                    key: 'payment9',
                    align: 'right',
                    width: 150,
                },
                {
                    title: 'PG 수수료 부가세',
                    dataIndex: 'payment10',
                    key: 'payment10',
                    align: 'right',
                    width: 150,
                },
                {
                    title: 'PG 수수료 합계',
                    dataIndex: 'payment11',
                    key: 'payment11',
                    align: 'right',
                    width: 150,
                },
              ]
            },
            {
              title: '월 입금예정금액',
              dataIndex: 'payment12',
              key: 'payment12',
              align: 'right',
              width: 150,
            },
          ]
        },
        {
          title: '실제입금금액',
          dataIndex: 'payment13',
          key: 'payment13',
          align: 'right',
          width: 150,
        },
        {
          title: '보정처리금액',
          children: [
            {
                title: '가수금',
                dataIndex: 'payment14',
                key: 'payment14',
                align: 'right',
                width: 150,
            },
            {
                title: '가지급금',
                dataIndex: 'payment15',
                key: 'payment15',
                width: 150,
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
                        title: '건수 차액',
                        dataIndex: 'payment16',
                        key: 'payment16',
                        width: 100,
                    },
                    {
                        title: '수수료 차액',
                        dataIndex: 'payment17',
                        key: 'payment17',
                        align: 'right',
                        width: 150,
                    },
                ]
            },
            {
                title: '미수채권',
                children: [
                    {
                        title: '건수 차액',
                        dataIndex: 'payment16',
                        key: 'payment16',
                        width: 100,
                    },
                    {
                        title: '수수료 차액',
                        dataIndex: 'payment17',
                        key: 'payment17',
                        align: 'right',
                        width: 150,
                    },
                ]
            },
          ]
        },
        {
          title: '월 확정금액',
          dataIndex: 'payment18',
          key: 'payment18',
          align: 'right',
          width: 150,
        },
        {
          title: '차액',
          dataIndex: 'payment19',
          key: 'payment19',
          align: 'right',
          width: 150,
        },
        {
          title: '월채권마감상태',
          dataIndex: 'payment20',
          key: 'payment20',
          width: 120,
        },
      ];
    
      const data = [
        {
          key: '1',
          num: '1',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '2',
          num: '2',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '3',
          num: '3',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '4',
          num: '4',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '5',
          num: '5',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '6',
          num: '6',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '7',
          num: '7',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '8',
          num: '8',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '9',
          num: '9',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
        },
        {
          key: '10',
          num: '10',
          month: <a href="#" className='linkTxt' title="일별 예정마감 내역 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0602', '일별 예정마감 내역', 'width=800, height=600, top=150, left=150')}}>2021-07</a>,
          company: 'LG CNS',
          numCase: <button type="button" className="linkTxt" ><span className="hide">결제사별 1일~말일까지의 일별 raw데이터 다운로드</span>2</button>,
          payment1: '10,000',
          payment2: '2,000',
          payment3: '100,000',
          payment4: '100,000,000',
          payment5: '네이버페이 포인트',
          payment6: <button type="button" className="linkTxt" ><span className="hide">결제사, 결제수단별 1일~말일까지의 일별 raw데이터 다운로드</span>10</button>,
          payment7: '100,000',
          payment8: '100%',
          payment9: '900',
          payment10: '1',
          payment11: '10',
          payment12: '356,000,000',
          payment13: '999,999,999',
          payment14: '100',
          payment15: '100,000,000',
          payment16: '100,235',
          payment17: '100,000,000',
          payment18: '789,000',
          payment19: '100,000,000',
          payment20: <a href="#" className='linkTxt' title="해당 페이지로 가기 (새 창 열림)" onClick={(e) => {e.preventDefault(); window.open('BD_0200', '', 'width=800, height=600, top=150, left=150')}}>미완료</a>,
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
              <Row style={{marginBottom:20}}>
                <Col style={{marginRight:30}}>
                    <Space>
                        <Form.Item label={'기준월'}>
                            <DatePicker onChange={onChange} picker="year" style={{marginRight:3}}/>~
                            <DatePicker onChange={onChange} picker="month" style={{marginLeft:3}}/>
                        </Form.Item>
                    </Space>
                </Col>
              </Row>
              <Row className="select-area">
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
                    <Form.Item label={'월채권마감상태'}>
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
                      집계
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
                tradeTitle={'거래월'}
                lookUpTitle={'조회일'}
                tradeDate={'2015-04'}
                lookupDate={'2020-03-20'}
                tableTitle={'월채권 마감'}
              >
                <Button
                  type="primary"
                  style={{ fontWeight: 300 }}
                  onClick={() => confirm('미완료 예정마감이 있습니다. $결제사명$ 월별 마감내역을 확인하겠습니까?')}
                  >
                    월채권 마감</Button>

                <Button
                  type="default"
                  onClick={() =>
                    window.open(
                      'BD_0606',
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
                      '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 "일채권 예정마감_210701_210703_01.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다',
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

export default BD_0600;
