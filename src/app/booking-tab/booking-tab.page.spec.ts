import { ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { ExploreContainerComponentModule } from '../explore-container/explore-container.module';

import { BookingTabPage } from './booking-tab.page';

describe('BookingTabPage', () => {
  let component: BookingTabPage;
  let fixture: ComponentFixture<BookingTabPage>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BookingTabPage],
      imports: [IonicModule.forRoot(), ExploreContainerComponentModule]
    }).compileComponents();

    fixture = TestBed.createComponent(BookingTabPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
