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
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';

const SL_0401 = (props) => {
  const [value, setValue] = React.useState(2);
  const { Option } = Select;
  const onChange = (e) => {
    setValue(e.target.value);
  };
  const { Title } = Typography;

  const columns = [
    {
      title: '번호',
      dataIndex: 'index1',
      key: 'index1',
      flxed: 'left',
      width: 80,
    },
    {
      title: '대사일',
      dataIndex: 'index2',
      key: 'index2',
      flxed: 'left',
      width: 120,
    },
    {
      title: '정산구분',
      flxed: 'left',
      width: 80,
      colSpan: 2,
      render: (_, __, index) => {
        if (index % 3 === 0) {
          return '주문';
        }
        return '대량주문';
      },
    },
    {
      colSpan: 0,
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
      title: '주문번호',
      dataIndex: 'index4',
      key: 'index4',
      width: 150,
    },
    {
      title: '거래번호',
      dataIndex: 'index5',
      key: 'index5',
      width: 150,
    },
    {
      title: '불일치내역',
      children: [
        {
          title: '결제예정 마감내역',
          dataIndex: 'index6',
          key: 'index6',
          width: 150,
        },
        {
          title: '컬리 주문내역',
          dataIndex: 'index7',
          key: 'index7',
          width: 150,
        },
      ],
    },
    {
      title: '차액',
      dataIndex: 'index8',
      key: 'index8',
      align: 'right',
      width: 150,
    },
    {
      title: '메모',
      dataIndex: 'index9',
      key: 'index9',
      width: 300,
    },
    {
      title: '작업일시',
      dataIndex: 'index10',
      key: 'index10',
      width: 120,
    },
    {
      title: '작업자',
      dataIndex: 'index11',
      key: 'index11',
      width: 100,
    },
  ];

  const data = [
    {
      key: '1',
      index1: '1',
      index2: '2021-04-01',
      index4: '1111-2222-3333',
      index5: '1111-2222-3333',
      index6: '',
      index7: '',
      index8: '999,999,999',
      index9: '가나다라마바사',
      index10: '2021-07-03 21:45:00',
      index11: '유아인',
    },
    {
      key: '2',
      index1: '1',
      index2: '2021-04-01',
      index4: '1111-2222-3333',
      index5: '1111-2222-3333',
      index6: '',
      index7: '',
      index8: '999,999,999',
      index9: '가나다라마바사',
      index10: '2021-07-03 21:45:00',
      index11: '유아인',
    },
  ];

  return (
    <>
      <Card>
        <Form>
          <Row>
            <Col>
              <Title level={2} className="sub-tit">
                조회조건
              </Title>
            </Col>
          </Row>
          <Row>
            <Col style={{ marginBottom: 20 }}>
              <Space>
                <Form.Item label={'기준월'}>
                  <DatePicker
                    onChange={onChange}
                    picker="year"
                    style={{ marginRight: 3 }}
                  />
                  ~
                  <DatePicker
                    onChange={onChange}
                    picker="month"
                    style={{ marginLeft: 3 }}
                  />
                </Form.Item>
              </Space>
            </Col>
          </Row>

          <NewWindowSearch>
            <Select
              className="mgr-5"
              defaultValue="주문번호"
              title="검색조건샌택"
            >
              <Option value="1">주문번호</Option>
              <Option value="2">거래번호</Option>
            </Select>
          </NewWindowSearch>
        </Form>
      </Card>
      <Card className="table-area">
        <CommonTable
          columns={columns}
          data={data}
          unit
          pagination
          tableTitle="일매출대사 일자별 불일치내역 "
          tradeTitle="마감월"
          tradeDate="2020-01"
          lookUpTitle="조회일"
          lookupDate="2020-01-20"
          showDate
        >
          <Button
            className="mgl-10"
            type={'black'}
            icon={<DownloadOutlined />}
            onClick={() =>
              confirm(
                '요청하신 내역을 csv파일로 다운로드 합니다. 파일명은 “$파일명$.csv"입니다. 확인 버튼을 클릭하시면 다운로드가 실행됩니다. 완료된 파일은 ‘시스템 > 다운로드 관리’에서 확인 가능합니다.',
              )
            }
          >
            엑셀 다운로드
          </Button>
        </CommonTable>
      </Card>
    </>
  );
};

export default SL_0401;
