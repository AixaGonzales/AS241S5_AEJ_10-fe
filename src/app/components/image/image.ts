import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { ImageRequest } from '../../models/image-request.model';

@Component({
  selector: 'app-image',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './image.html',
  styleUrls: ['./image.css']
})
export class ImageComponent implements OnInit {
  images: ImageRequest[] = [];
  showEditModal = false;
  newPrompt = '';
  editPrompt = '';
  selectedImage: ImageRequest | null = null;

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadImages();
  }

  loadImages() {
    this.apiService.getAllImages().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.images = res.data;
        }
      },
      error: (err) => console.error('Error loading images:', err)
    });
  }

  createImage() {
    if (!this.newPrompt.trim()) return;
    
    this.apiService.createImage(this.newPrompt).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.loadImages();
          this.newPrompt = '';
        }
      },
      error: (err) => {
        alert('Error al generar la imagen');
      }
    });
  }

  editImage(image: ImageRequest) {
    this.selectedImage = image;
    this.editPrompt = image.prompt;
    this.showEditModal = true;
  }

  updateImage() {
    if (!this.selectedImage || !this.editPrompt.trim()) return;
    
    this.apiService.updateImage(this.selectedImage.id, this.editPrompt).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.loadImages();
          this.closeEditModal();
        }
      },
      error: (err) => {
        alert('Error al regenerar la imagen');
      }
    });
  }

  deleteImage(id: string) {
    if (confirm('¿Eliminar esta imagen?')) {
      this.apiService.deleteImage(id).subscribe({
        next: (res) => {
          if (res.success) {
            this.loadImages();
          }
        },
        error: (err) => {
          alert('Error al eliminar la imagen');
        }
      });
    }
  }

  closeEditModal() {
    this.showEditModal = false;
    this.editPrompt = '';
    this.selectedImage = null;
  }

  truncate(text: string, length: number): string {
    if (!text) return '';
    if (text.length <= length) return text;
    return text.substring(0, length) + '...';
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Hace unos segundos';
    if (minutes < 60) return `Hace ${minutes} minutos`;
    if (minutes < 1440) return `Hace ${Math.floor(minutes / 60)} horas`;
    return `Hace ${Math.floor(minutes / 1440)} días`;
  }
}