import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PageBComponent } from '../page-b/page-b.component';

@Component({
  selector: 'app-page-a',
  imports: [FormsModule,PageBComponent],
  templateUrl: './page-a.component.html',
  styleUrl: './page-a.component.scss'
})
export class PageAComponent {
 formData={//要在父元件渲染的資料
  name:'',
  email:'',
  address:'',
 }
 //去取的我們子元件發送的通知
 getData(data:{name:string,address:string,email:string})
  console.log(data);
  this.formData=data;

}

}
