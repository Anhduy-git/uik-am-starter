import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {
  UikAppContextToAppTitleConverter
} from '@visiativ/uik-am';
import { MockUikAppContextToAppTitleConverter } from '../testing/mock-uik-app-context-to-app-title-converter';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    })
      .overrideComponent(App, {
        set: {
          template: '',
          providers: [
            {
              provide: UikAppContextToAppTitleConverter,
              useClass: MockUikAppContextToAppTitleConverter
            }
          ]
        }
      })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });
});
