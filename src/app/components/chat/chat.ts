import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class ChatComponent implements OnInit {
  chats: any[] = [];
  selectedChat: any = null;
  showCreateModal = false;
  showEditModal = false;
  newPrompt = '';
  editPrompt = '';
  editPromptModal = '';
  isLoading = false;
  messages: any[] = [];

  constructor(private apiService: ApiService) {}

  ngOnInit() {
    this.loadChats();
  }

  loadChats() {
    this.apiService.getAllChats().subscribe({
      next: (res: any) => {
        if (res && res.success && res.data) {
          this.chats = res.data;
        }
      },
      error: (err) => console.error('Error loading chats:', err)
    });
  }

  startNewChat() {
    this.newPrompt = '';
    this.showCreateModal = true;
  }

  createChat() {
    if (!this.newPrompt.trim()) return;
    
    this.apiService.createChat(this.newPrompt).subscribe({
      next: (res: any) => {
        if (res && res.success && res.data) {
          this.loadChats();
          this.closeModal();
          this.selectedChat = res.data;
          this.editPrompt = '';
        }
      },
      error: (err) => {
        console.error('Error creating chat:', err);
        alert('Error al crear la conversación');
      }
    });
  }

  selectChat(chat: any) {
    this.selectedChat = chat;
    this.editPrompt = chat.prompt;
  }

  editChat(event: Event, chat: any) {
    event.stopPropagation();
    this.editPromptModal = chat.prompt;
    this.showEditModal = true;
    this.selectedChat = chat;
  }

  confirmEdit() {
    if (!this.selectedChat || !this.editPromptModal.trim()) return;
    
    this.apiService.updateChat(this.selectedChat.id, this.editPromptModal).subscribe({
      next: (res: any) => {
        if (res && res.success && res.data) {
          this.loadChats();
          this.selectedChat = res.data;
          this.editPrompt = res.data.prompt;
          this.closeEditModal();
        }
      },
      error: (err) => {
        console.error('Error updating chat:', err);
        alert('Error al actualizar');
      }
    });
  }

  updateChat() {
    if (!this.selectedChat || !this.editPrompt.trim()) return;
    
    this.apiService.updateChat(this.selectedChat.id, this.editPrompt).subscribe({
      next: (res: any) => {
        if (res && res.success && res.data) {
          this.loadChats();
          this.selectedChat = res.data;
        }
      },
      error: (err) => {
        console.error('Error updating chat:', err);
        alert('Error al actualizar');
      }
    });
  }

  deleteChat(event: Event, id: string) {
    event.stopPropagation();
    if (confirm('¿Eliminar esta conversación?')) {
      this.apiService.deleteChat(id).subscribe({
        next: (res: any) => {
          if (res && res.success) {
            this.loadChats();
            if (this.selectedChat?.id === id) {
              this.selectedChat = null;
            }
          }
        },
        error: (err) => {
          console.error('Error deleting chat:', err);
          alert('Error al eliminar');
        }
      });
    }
  }

  closeModal() {
    this.showCreateModal = false;
    this.newPrompt = '';
  }

  closeEditModal() {
    this.showEditModal = false;
    this.editPromptModal = '';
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