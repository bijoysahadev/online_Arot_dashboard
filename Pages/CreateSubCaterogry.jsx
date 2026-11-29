import React, { useEffect, useState } from 'react'
import { Button, Checkbox, Form, Input } from 'antd';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { Select } from 'antd';
const CreateSubCaterogry = () => {
  let [allCategory,setAllCategory]=useState([])
  let[categoryid,setCategoryId]=useState()

const userInfo = useSelector((state) => state.userInfo.value);
console.log("userInfo:", userInfo, typeof userInfo);

const onChange = value => {
  setCategoryId(value);
};
const onSearch = value => {
  console.log('search:', value);
};

 const onFinish = async values =>  {
    // console.log(values);
    
  // console.log(values.Categoryname);
   let data = await axios.post("http://localhost:3000/api/v1/product/createsubcategory",{
    subcategoryname: values.subcategoryname,
    categoryid: categoryid,
    subcategoryownerid:userInfo.id
   })
  console.log(data);
  
  if(data.data.success==="Category Created!") {
    toast.success("Category Created!")
  }
   if(data.data.error==="Already Category Exits!") {
    toast.error("Category Already Exits")
  }
  };
  const onFinishFailed = errorInfo => {
    console.log('Failed:', errorInfo);
  };
  useEffect(()=>{
  async function allcategory(){
   const data =await axios.get(" http://localhost:3000/api/v1/product/viewCateogory")
let arr=[]
// setAllCategory();
data.data.map(item=>{
      arr.push(
        {
          value: item._id,
        label: item.categoryname,
        }
      )

 
})
 setAllCategory(arr)
  }
allcategory()
  },[])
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
          label="Sub Category Name"
          name="subcategoryname"
          rules={[{ required: true, message: 'Please input your SubCategory name' }]}
        >
          <Input />
        </Form.Item>
<label className='ml-10!' htmlFor="">Category Name
   <Select
   className='ml-20! mb-5! '
    showSearch={{ optionFilterProp: 'label', onSearch }}
    placeholder="Select a person"
    onChange={onChange}
    options={allCategory}
  />
</label>

      

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Create SubCategory
          </Button>
        </Form.Item>
      </Form>
    <Toaster />
    </div>
  )
}

export default CreateSubCaterogry