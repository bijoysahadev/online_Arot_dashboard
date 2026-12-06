import React, { useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import slugify from 'react-slugify';
const CreateProduct = () => {
  let [image,setImage]=useState("")
  let [slug,setSlug]=useState()
   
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
          label="Product Name"
          name="productname"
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
      
        <label  className='inline !ml-36 !mr-10' htmlFor="">Slug
          <input  disabled className='!ml-6 !mb-10 inline border border-black py-1 px-4' type="text" defaultValue={slugify(slug)} />
        </label>

     

        {/* <Form.Item name="remember" valuePropName="checked" label={null}>
      <Checkbox>Remember me</Checkbox>
    </Form.Item> */}

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Create
          </Button>
        </Form.Item>
      </Form>
      <Toaster/>
    </div>
  )
}

export default CreateProduct