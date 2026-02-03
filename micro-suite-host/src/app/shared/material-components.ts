import { NgModule } from "@angular/core";
import { MatIconModule } from "@angular/material/icon"
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from "@angular/material/paginator";
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from "@angular/material/input";
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatOptionModule } from '@angular/material/core';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatListModule } from '@angular/material/list';
import { MatChipsModule } from '@angular/material/chips';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatButtonToggleModule } from "@angular/material/button-toggle";
@NgModule({
    imports: [
        MatIconModule,
        MatDialogModule,
        MatTableModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatCardModule,
        MatNativeDateModule,
        MatOptionModule,
        MatSelectModule,
        MatTooltipModule,
        MatListModule,
        MatChipsModule,
        MatToolbarModule,
        MatProgressBarModule,
        MatButtonModule,
        ReactiveFormsModule,
        FormsModule,
        MatSlideToggleModule,
        MatButtonToggleModule

    ],
    exports: [
        MatIconModule,
        MatDialogModule,
        MatTableModule,
        MatPaginatorModule,
        MatFormFieldModule,
        MatInputModule,
        MatDatepickerModule,
        MatCardModule,
        MatNativeDateModule,
        MatOptionModule,
        MatSelectModule,
        MatTooltipModule,
        MatListModule,
        MatChipsModule,
        MatToolbarModule,
        MatProgressBarModule,
        MatButtonModule,
        ReactiveFormsModule,
        FormsModule,
        MatSlideToggleModule,
        MatButtonToggleModule
    ]
})

export class AppMaterialModule { }