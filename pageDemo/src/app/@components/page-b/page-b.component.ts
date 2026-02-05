import { Component, output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-page-b',
  imports: [FormsModule],
  templateUrl: './page-b.component.html',
  styleUrl: './page-b.component.scss'
})
export class PageBComponent {
  myName:string='';
  myEmail:string='';
  myAddress:string='';

  submitData=output<{
    name:string,
    email:string,
    address:string,
}>()
  send(){
    this.submitData.emit({
      name:this.myName,
      email:this.myEmail,
      address:this.myAddress
    })
}


ngOnInit(): void {



  }

}
