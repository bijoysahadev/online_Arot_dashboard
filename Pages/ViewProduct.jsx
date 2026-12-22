import React, { useEffect, useState } from 'react'
import { Flex, Space, Table, Tag } from 'antd';
import axios from 'axios';
const ViewProduct = () => {
  let [alldata,setAlldate]=useState([])
const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
   
  },
  {
    title: 'Image',
    dataIndex: 'image',
    key: 'image',
       render: text => <img  width={`50px`} src={text}  />,
  },
  {
    title: 'RegularPrice',
    dataIndex: 'regularprice',
    key: 'regularprice',
  },
  {
    title: 'SellPrice',
    dataIndex: 'sellprice',
    key: 'sellprice',
  },
  {
    title: 'Slug',
    dataIndex: 'slug',
    key: 'slug',
  },
  
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
      <a href="">Edit</a>
      <a href="">delete</a>
      </Space>
    ),
  },
];
// const data = [
//   {
//     key: '1',
//     name: 'item.name',
//     image: item.image,
//     regularprice: '100',
//     sellprice:"30",
//     slug:"20",
   
//   },

// ];
useEffect(()=>{
 async function allPPProduct(){
  let data = await axios.get("http://localhost:3000/api/v1/product/viewproduct")
  console.log(data.data);
  let arr=[]
  data.data.map((item)=>
  arr.push(
    {
      
    
    name: item.name,
    image: item.image,
    regularprice: item.regularprice,
    sellprice:item.sellprice,
    slug:item.slug,
   
  
    
  }
  ))
setAlldate(arr)
}
allPPProduct()
},[])
  return (
    <div>
<Table columns={columns} dataSource={alldata} />;


    </div>
  )
}

export default ViewProduct