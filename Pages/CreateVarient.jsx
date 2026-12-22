import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import axios from 'axios';
import { Select } from 'antd';
import { Link, useNavigate } from 'react-router-dom';

import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import slugify from 'react-slugify';
const CreateVarient = () => {
  const onChange = value => {
  console.log(`selected ${value}`);
};
const onSearch = value => {
  console.log('search:', value);
};
  let [image,setImage]=useState("")
  let [slug,setSlug]=useState()
  let [allproduct,setAllproduct]=useState([])
   
    let handleImage=(e)=>{{
      setImage(e.target.files[0]);
      
    }}
 const onFinish = async values =>  {
    console.log(values.name);
   
  // console.log(values.Categoryname);
   let data = await axios.post("http://localhost:3000/api/v1/product/createproduct",{
 name:values.productname,
 description:values.productdescription,
 image:image,
 sellprice:values.sellprice,
 regularprice:values.regularprice,
 slug:slug,
   },{
    headers:{
      "Content-Type":"multipart/form-data"
    }
   })
  console.log(data);
  
  if(data.data.success==="Product Created!") {
    toast.success("Product Created!");
  }
   if(data.data.error==="Product Exits") {
    toast.error("Product Exits")
  }
  };


useEffect(()=>{
 async function allPPProduct(){
  let data = await axios.get("http://localhost:3000/api/v1/product/viewproduct")
  console.log(data.data);
  let arr=[]
  data.data.map((item)=>
  arr.push(
  {
        value: item._id,
        label: item.name,
      },
  ))
setAllproduct(arr)
}
allPPProduct()
},[])

  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };


  
  return (
    <div>


        <Form 
        
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        autoComplete="off"
      >
   
 
        <Form.Item
          label="Variant Name"
          name="vareinttname"
          rules={[{ required: true, message: 'Please input your Product name' }]}
        >
          <Input onChange={(e)=>setSlug(e.target.value)} />
        </Form.Item>

        <Form.Item
          label="Product description"
          name="productdescription"
          rules={[{ required: true, message: 'Please input your Product discription' }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label=" Image"
          name="image"
          rules={[{ required: true, message: 'Please input your Product image' }]}
        >
          <Input  onChange={handleImage} type="file" />
        </Form.Item>
        <Form.Item
          label="Regular Price"
          name="regularprice"
          rules={[{ required: true, message: 'Please input your Regular Price' }]}
        >
          <Input />
        </Form.Item>
        <Form.Item
          label="Sell Price"
          name="sellprice"
          rules={[{ required: true, message: 'Please input your Sell Price' }]}
        >
          <Input />
        </Form.Item>
      
      <label className='!ml-6 !mt-20 ' >
        Product NAme:
     
      <Select
      className='mt-3 ml-6 '
    showSearch={{ optionFilterProp: 'label', onSearch }}
    placeholder="Select a person"
    onChange={onChange}
    options={allproduct}
  />
   </label>

     

        {/* <Form.Item name="remember" valuePropName="checked" label={null}>
      <Checkbox>Remember me</Checkbox>
    </Form.Item> */}

        <Form.Item label={null}>
          <Button className='mt-4' type="primary" htmlType="submit">
            Create
          </Button>
        </Form.Item>
      </Form>
      <Toaster/>
    </div>
  )
}

export default CreateVarient