import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Service } from './service';
import jsPDF from 'jspdf';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-crud',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './crud.html',
  styleUrl: './crud.scss',
})
export class Crud implements OnInit {

  studenForm!:FormGroup;

  signatureFile!:File;

  service=inject(Service);


  studentData:any;

  countries: string[] = ['United States', 'Canada', 'United Kingdom', 'Australia', 'Germany'];
  states: string[] = [];
  cities: string[] = [];

  ngOnInit(): void {
    this.studenForm = new FormGroup({
      fullName: new FormControl(""),
      email: new FormControl(""),
      phone: new FormControl(""),
      dob: new FormControl(""),
      gender: new FormControl(""),
      age: new FormControl(""),
      addressline1: new FormControl(""),
      addressline2: new FormControl(""),
      city: new FormControl(""),
      state: new FormControl(""),
      country: new FormControl(""),
      pincode: new FormControl(""),
      occupation: new FormControl(""),
      income: new FormControl(""),
      signature: new FormControl(""),
    });

    this.studenForm.get('country')?.valueChanges.subscribe((country) => {
      if (country === 'United States') {
        this.states = ['California', 'Texas', 'Florida'];
      } else if (country === 'Canada') {
        this.states = ['Ontario', 'Quebec'];
      } else if (country === 'United Kingdom') {
        this.states = ['England', 'Scotland'];
      } else if (country === 'Australia') {
        this.states = ['New South Wales', 'Victoria'];
      } else if (country === 'Germany') {
        this.states = ['Bavaria', 'Berlin'];
      } else {
        this.states = [];
      }
      this.cities = [];
      this.studenForm.get('state')?.setValue('');
      this.studenForm.get('city')?.setValue('');
    });

    this.studenForm.get('state')?.valueChanges.subscribe((state) => {
      if (state === 'California') {
        this.cities = ['Los Angeles', 'San Francisco'];
      } else if (state === 'Texas') {
        this.cities = ['Houston', 'Dallas'];
      } else if (state === 'Florida') {
        this.cities = ['Miami', 'Orlando'];
      } else if (state === 'Ontario') {
        this.cities = ['Toronto', 'Ottawa'];
      } else if (state === 'Bavaria') {
        this.cities = ['Munich', 'Nuremberg'];
      } else {
        this.cities = [];
      }
      this.studenForm.get('city')?.setValue('');
    });
  }

  onSubmit(){
    // const formdata=new FormData();

    // Object.keys(this.studenForm.value).forEach(key => {
    //   formdata.append(key, this.studenForm.value[key]);
    // });

    // if(this.studenForm.value.signature){
    //   formdata.append('signature', this.signatureFile);
    // }

    // console.log(formdata);
    this.service.addStudent(this.studenForm.value).subscribe((res)=>{
      console.log(res);
      this.generatePDF(res);
    })
  }

  onFileChange(event:any){
    const file=event.target.files[0];
    this.signatureFile=file;
    this.studenForm.patchValue({
      signature:file
    });

    console.log(this.studenForm.value);
  }

  generatePDF(data: any) {
    const doc = new jsPDF();

    doc.text('Employee Details', 10, 10);
    doc.text(`Name: ${data.fullName}`, 10, 20);
    doc.text(`Email: ${data.email}`, 10, 40);
    doc.text(`Phone: ${data.phone}`, 10, 60);
    doc.text(`Date of Birth: ${data.dob}`, 10, 80);
    doc.text(`Gender: ${data.gender}`, 10, 100);    
    doc.text(`Age: ${data.age}`, 10, 120);
    doc.text(`Address Line 1: ${data.addressline1}`, 10, 140);
    doc.text(`Address Line 2: ${data.addressline2}`, 10, 160);
    doc.text(`City: ${data.city}`, 10, 180);
    doc.text(`State: ${data.state}`, 10, 200);
    doc.text(`Country: ${data.country}`, 10, 220);
    doc.text(`Pincode: ${data.pincode}`, 10, 240);
    doc.text(`Occupation: ${data.occupation}`, 10, 260);
    doc.text(`Income: ${data.income}`, 10, 280);

    doc.save('employee-details.pdf');
  }

}
