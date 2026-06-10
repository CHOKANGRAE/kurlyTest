import React from 'react';
import {
  Button,
  Card,
  Descriptions,
  Input,
  Radio,
  Table,
  Typography,
} from 'antd';
import {
  descriptionContentStyle,
  descriptionLabelStyle,
  noBorderContentStyle,
  noBorderLabelStyle,
} from '../../../assets/style/ObjectStyle';
import DatePickers from '../../../components/datepickers/DatePickers';
import Checkbox from 'antd/lib/checkbox/Checkbox';
import CommonTable from '../../../components/CommonTable';

const SY_0106 = (props) => {
  const [value, setValue] = React.useState(1);
  const { Title } = Typography;

  const columns = [
    {
      title: '1depth',
      dataIndex: 'num',
      key: 'name',
      fixed:'left',
      width: 300,
    },
    {
      title: '2depth',
      dataIndex: 'day',
      key: 'day',
      width: 300,
    },
    {
      title: '3depth',
      dataIndex: 'company',
      key: 'company',
      width: 300,
    },
    {
      title: '사용권한',
      children: [
        {
          title: () => (
            <>
              <Checkbox /> <span style={{ marginLeft: 8 }}>읽기</span>
            </>
          ),
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'center',
          width: 100,
          render: () => <Checkbox />,
        },
        {
          title: (
            <>
              <Checkbox /> <span style={{ marginLeft: 8 }}>쓰기</span>
            </>
          ),
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'center',
          width: 100,
          render: () => <Checkbox />,
        },
        {
          title: (
            <>
              <Checkbox /> <span style={{ marginLeft: 8 }}>다운로드</span>
            </>
          ),
          dataIndex: 'payment1',
          key: 'payment1',
          align: 'center',
          width: 100,
          render: () => <Checkbox />,
        },
      ],
    },
  ];

  const data = [
    {
      key: '1',
      num: '1',
      userName: '홍길동',
      userId: 'zmf1119',
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '2',
      num: '2',
      userName: '홍길동',
      userId: 'zmf1119',
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
      payment10: '1',
    },
    {
      key: '3',
      num: '3',
      userName: '홍길동',
      userId: 'zmf1119',
      accessGroup: 'FA 관리자',
      alarmYN: 'Y',
      alarmChannel: 'Slack, email',
      email: 'zmf1118@gmail.com',
      createdAt: '2017-04-10',
      endDate: '2019-02-25',
    },
  ];

  const columns2 = [
    {
      title: '선택',
      dataIndex: 'select',
      key: 'select',
      width: 80,
      render: () => <Checkbox />,
    },
    {
      title: '번호',
      dataIndex: 'number',
      key: 'number',
      width: 80,
    },
    {
      title: '사용자계정',
      dataIndex: 'userId',
      key: 'userId',
      width: 120,
    },
    {
      title: '이름',
      dataIndex: 'name',
      key: 'name',
      width: 100,
    },
  ];

  const data2 = [
    {
      key: '1',
      select: '1',
      number: '1',
      userId: 'zmf1119',
      name: '홍길동',
    },
    {
      key: '2',
      select: '2',
      number: '1',
      userId: 'zmf1119',
      name: '홍길동',
    },
    {
      key: '3',
      select: '3',
      number: '1',
      userId: 'zmf1119',
      name: '홍길동',
    },
  ];

  return (
    <div className="new-window-layout popup2">
      <div className="topa">
        <Title className="sub-tit" level={2}>
          권한그룹 등록/수정
        </Title>
        <Descriptions
          className="select-area clear"
          column={1}
          labelStyle={noBorderLabelStyle}
          contentStyle={noBorderContentStyle}
        >
          <Descriptions.Item label="권한그룹명">
            <Input
              className="ant-description-input"
              placeholder={'최대 20자 입력가능'}
            />
          </Descriptions.Item>
          <Descriptions.Item label="마감권한 구분">
            <Radio.Group value={value}>
              <Radio value={1}>미부여</Radio>
              <Radio value={2}>1차 마감</Radio>
              <Radio value={3}>최종마감</Radio>
            </Radio.Group>
          </Descriptions.Item>
          <Descriptions.Item label="권한그룹 유효기간">
            <DatePickers />
          </Descriptions.Item>
          <Descriptions.Item label="사용여부">
            <Radio.Group value={value}>
              <Radio value={1}>Y</Radio>
              <Radio value={2}>N</Radio>
            </Radio.Group>
          </Descriptions.Item>
        </Descriptions>
      </div>
      <div className="mt30">
        <CommonTable columns={columns} data={data} tableTitle="권한메뉴 설정" />
      </div>

      <div className="mt30">
        <CommonTable columns={columns2} data={data2} tableTitle="등록 사용자 목록" pagination>
          <Button className="ant-button-small">삭제</Button>
        </CommonTable>
        <div className="sort-center">
          <div className="btn_box mb50">
            <Button className="default btn-min-width" type="primary">
              저장
            </Button>
            <Button className="default mgl-10 btn-min-width" type="default">
              취소
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SY_0106;
