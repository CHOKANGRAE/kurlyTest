import React from 'react';
import CommonTable from '../../../components/CommonTable';

const SL_0206 = (props) => {
  const columns = [
    {
      title: '주문번호',
      dataIndex: 'orderNumber',
      key: 'orderNumber',
      width: 150,
      fixed: 'left',
      render: (_, __, index) => {
        const obj = {
          children: '123456789',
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
      title: '거래번호',
      dataIndex: 'tradeNumber',
      key: 'tradeNumber',
      width: 150,
      fixed: 'left',
      render: (_, __, index) => {
        const obj = {
          children: 'tid123456788',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 4;
        }
        if (index === 4) {
          obj.props.rowSpan = 2;
        }
        return obj;
      },
    
    },
    {
      title: '배송구분',
      dataIndex: 'deliveryDivision',
      key: 'deliveryDivision',
      width: 100,
      render: (_, __, index) => {
        const obj = {
          children: '샛별배송',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 4;
        }
        if (index === 4) {
          obj.props.rowSpan = 2;
        }
        return obj;
      },
    
    },
    {
      title: '배송상태',
      dataIndex: 'deliveryState',
      key: 'deliveryState',
      width: 100,
      render: (_, __, index) => {
        const obj = {
          children: '배송완료',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 4;
        }
        if (index === 4) {
          obj.props.rowSpan = 2;
        }
        return obj;
      },
    },
    {
      title: 'CC(센터코드)',
      dataIndex: 'centerCode',
      key: 'centerCode',
      width: 100,
      render: (_, __, index) => {
        const obj = {
          children: 'CC01',
          props: {
            rowSpan: 0,
          },
        };
        if (index === 0) {
          obj.props.rowSpan = 4;
        }
        if (index === 4) {
          obj.props.rowSpan = 2;
        }
        return obj;
      },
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
      title: '상품구분',
      dataIndex: 'productDivision',
      key: 'productDivision',
      width: 100,
    },
    {
      title: '상품ID',
      dataIndex: 'productId',
      key: 'productId',
      width: 130,
    },
    {
      title: '상품명',
      dataIndex: 'productName',
      key: 'productName',
      width: 300,
    },
    {
      title: '수량',
      dataIndex: 'count',
      key: 'count',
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
      title: '발생적립금',
      dataIndex: 'savePoint',
      key: 'savePoint',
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
      dataIndex: 'taxPrice',
      key: 'taxPrice',
      width: 150,
      align: 'right',
    },
    {
      title: '합계',
      dataIndex: 'totalPrice',
      key: 'totalPrice',
      width: 150,
      align: 'right',
    },
  ];

  const data = [
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송후취소',
      centerCode: '00010',
      productId: 'MK0000032245',
      orderDate: '2020-02-30 23:59:59',
      tradeDate: '2020-02-30 23:59:59',
      deliveryDate: '2020-02-30 23:59:59',
      productDivision: '단수처리',
      productName: '산양삼 두유(190ml & 15ea)',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송중',
      centerCode: '00010',
      productId: '2',
      orderDate: '2020-02-30',
      tradeDate: '2020-02-30',
      deliveryDate: '2020-02-30',
      productDivision: '상품',
      productName: '라면',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송중',
      centerCode: '00010',
      productId: '2',
      orderDate: '2020-02-30',
      tradeDate: '2020-02-30',
      deliveryDate: '2020-02-30',
      productDivision: '상품',
      productName: '라면',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송중',
      centerCode: '00010',
      productId: '2',
      orderDate: '2020-02-30',
      tradeDate: '2020-02-30',
      deliveryDate: '2020-02-30',
      productDivision: '상품',
      productName: '라면',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송중',
      centerCode: '00010',
      productId: '2',
      orderDate: '2020-02-30',
      tradeDate: '2020-02-30',
      deliveryDate: '2020-02-30',
      productDivision: '상품',
      productName: '라면',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
    {
      key: '1',
      orderNumber: '1',
      tradeNumber: '3002',
      deliveryDivision: '샛별배송',
      deliveryState: '배송중',
      centerCode: '00010',
      productId: '2',
      orderDate: '2020-02-30',
      tradeDate: '2020-02-30',
      deliveryDate: '2020-02-30',
      productDivision: '상품',
      productName: '라면',
      count: '5',
      productPrice: '20,000',
      productDiscount: '500',
      couponeDiscount: '1000',
      userDiscount: '2000',
      usePoint: '500000',
      payPrice : '20000',
      savePoint: '1000',
      taxationPrice: '2000',
      taxFreePrice: '3000',
      taxPrice: '4000',
      totalPrice: '5000',
    },
  ];

  return (
    <div className="popup2">
      <div className="table-area">
        <CommonTable
          tableTitle="주문번호별 상품 상세내역"
          unit
          columns={columns}
          data={data}
        />
      </div>
    </div>
  );
};

export default SL_0206;
