import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, NavigationExtras } from '@angular/router';
@Component({
  selector: 'app-search-result',
  templateUrl: './search-result.page.html',
  styleUrls: ['./search-result.page.scss'],
})
export class SearchResultPage implements OnInit {
  searchResult: any;
  cars: any;
  pickup_date: any;
  return_date: any;
  days: any;
  constructor(private route: ActivatedRoute, private router: Router) {
    route.queryParams.subscribe(params => {
      if (router.getCurrentNavigation()?.extras.state) {
        this.searchResult = router.getCurrentNavigation()?.extras.state;
        console.log(this.searchResult);
        this.cars = this.searchResult.cars;
        this.pickup_date = new Date(this.searchResult.pickup_date);
        this.return_date = new Date(this.searchResult.return_date);
        if (this.searchResult.type == "Roundway") {
          var Time = this.return_date.getTime() - this.pickup_date.getTime();
          this.days = Math.ceil(Time / (1000 * 3600 * 24));
          if (this.days < 1) {
            this.days = 1;

          }
        }
        else {
          this.days = 1
        }

        console.log(this.days);

      }
    });
  }
  gotoCar(car_id: any) {
    let navigationExtras: NavigationExtras = {
      state: {
        "searchRes": this.searchResult,
        "car_id": car_id,
      }
    };
    this.router.navigate(['cab-details/'], navigationExtras);
  }
  ngOnInit() {
  }

}
