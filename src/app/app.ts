import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SearchService } from './search.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {

  searchQuery = '';

  constructor(private searchService: SearchService) {}

  onSearchChange() {
    this.searchService.updateSearch(this.searchQuery);
  }
}
