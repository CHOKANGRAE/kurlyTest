import React from 'react';
import {
  Input,
  Space,
  Button,
  Table,
  Typography,
  Checkbox,
  Upload,
  message
} from 'antd';
import {
  UploadOutlined,
} from '@ant-design/icons';
import DatePickers from '../../../components/datepickers/DatePickers';
import NewWindowTitle from '../../../components/PopUpItems/NewWindowTitle';
import NewWindowSearch from '../../../components/PopUpItems/NewWindowSearch';
import CommonTable from '../../../components/CommonTable';

function onChange(date, dateString) {}
function changeValue(obj){
	$(obj).siblings('em').html(obj.files[0].name);
}

const props = {
  name: 'file',
  action: 'https://www.mocky.io/v2/5cc8019d300000980a055e76',
  headers: {
    authorization: 'authorization-text',
  },
  onChange(info) {
    if (info.file.status !== 'uploading') {
    }
    if (info.file.status === 'done') {
      message.success(`${info.file.name} file uploaded successfully`);
    } else if (info.file.status === 'error') {
      message.error(`${info.file.name} file upload failed.`);
    }
  },
};

const detailsColumns = [
  {
    title: '정산일',
    dataIndex: 'day',
    key: 'day',
    width: 150,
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
    title: '결제수단',
    dataIndex: 'payCase',
    key: 'payCase',
    width: 120,
  },
  {
    title: '입금예정금액',
    dataIndex: 'price1',
    key: 'price1',
    align: 'right',
    width: 150,
  },
  {
    title: '실제입금금액',
    dataIndex: 'price2',
    key: 'price2',
    align: 'right',
    width: 150,
  },
  {
    title: '보정금액',
    dataIndex: 'price3',
    key: 'price3',
    width: 240,
    render: () => (
      <div className="flex">
        <div className="plus-minus">
            <button type="button"><span className="hide">금액 올리기</span></button>
            <button type="button"><span className="hide">금액 내리기</span></button>
        </div>
        <div className="txtRight">
          <Input placeholder="" />
        </div>
      </div>
    ),
  },
  {
    title: '차액',
    dataIndex: 'price4',
    key: 'price4',
    align: 'right',
    width: 150,
  },
  {
    title: '파일업로드',
    dataIndex: 'upload',
    key: 'upload',
    width: 520,
    render: () => (
      <div className="upload">
        <div>
          <input id="file" type="file" name="file" title="파일첨부" />
          <Button type="default" style={{ padding: 0}}><label htmlFor="file" style={{ padding: '0 26px', lineHeight: '40px', display: 'block', cursor: 'pointer' }}>파일첨부</label></Button>
        </div>
        <Button type="default" className="file-delete">삭제</Button>
      </div>
    ),
  },
];

const detailsData = [
  {
    key: '1',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '2',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '3',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '4',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '5',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '6',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '7',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '8',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '9',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: '',
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
  {
    key: '10',
    day: '2021-07-01',
    company: '토스페이먼츠㈜',
    payCase: '신용카드',
    price1: '1,000,000,000',
    price2: '1,000,000,000',
    price3: (
      <div className="txtRight">
        <Input placeholder="" />
      </div>
    ),
    price4: '1,000,000,000',
    upload: {
      /*<><Row className="file_up"><Space><Upload {...props}><input title="파일첨부" placeholder="파일첨부"></Upload><button type="button" className="state btn-purple">파일 찾기</button><button type="button" className="state">삭제</button></Space></Row></>*/
    },
  },
];

const detailsColumns2 = [
  {
    title: '작업일시',
    dataIndex: 'day',
    key: 'day',
    width: 150,
    fixed: 'left',
  },
  {
    title: '작업자',
    dataIndex: 'worker',
    key: 'worker',
    fixed: 'left',
    width: 150,
  },
  {
    title: '금액보정내용',
    dataIndex: 'pay',
    key: 'pay',
    align: 'left',
    width: 150,
  },
  {
    title: '확정메모',
    dataIndex: 'memo',
    key: 'memo',
  },
];

const detailsData2 = [
  {
    key: '1',
    day: '2021-07-01 10:59:59',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '2',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '3',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '4',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '5',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '6',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '7',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '8',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '9',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
  {
    key: '10',
    day: '2021-07-01',
    worker: '홍길동',
    pay: '+1,000',
    memo: '토스페이먼츠 담당자 홍길동에게 추가 입금 분, 익일 정산대금에 추가 입금 받기로 함.',
  },
];

function handleChange(value) {
  console.log(`selected ${value}`);
}
const BD_0503 = (props) => {
  const { Title } = Typography;
  const { TextArea } = Input;

  return (
    <div
      className={('basic-layout', 'popup')}
      style={{ backgroundColor: '#fff', overflowX: 'auto' }}
    >
      <div style={{ padding: '50px 56px 80px' }}>
        <h1 className="popupTitle">입금금액 불일치 금액보정</h1>
        <section className="sub-each">
          <div className="table-area">
            <CommonTable
              columns={detailsColumns}
              data={detailsData}
              unit
              tableTitle={'확정마감 입금금액 불일치 금액 보정'}
            ></CommonTable>
          </div>
          <div>
            <Title level={2} className="sub-tit">
              확정마감 보정처리 메모
            </Title>
            <TextArea rows={4} title={'내용을 입력해주세요.'} />
          </div>
          <div className="center-buttons underLine">
            <Space>
              <Button type="primary">확인</Button>
              <Button type="default">취소</Button>
            </Space>
          </div>
          <div>
            <CommonTable
              columns={detailsColumns2}
              data={detailsData2}
              tableTitle={'확정마감 보정처리 변경이력'}
            ></CommonTable>
          </div>
        </section>
      </div>
    </div>
  );
};

export default BD_0503;
