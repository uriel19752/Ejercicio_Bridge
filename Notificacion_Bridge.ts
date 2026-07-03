namespace NotificationsBridge {
  // Implementación
  interface NotificationChannel {
    send(message: string): void;
  }

  // Implementación concretas
  class EmailChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`Enviando notificación por correo electronico: ${message}`);
    }
  }

  class SMSChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`Enviando notificación por SMS: ${message}`);
    }
  }

  class PushNotificationChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`Enviando notificación push: ${message}`);
    }
  }

  class WhatsAppChannel implements NotificationChannel {
    send(message: string): void {
      console.log(`Enviando notificación por WhatsApp: ${message}`);
    }
  }

  // Abstracción
  abstract class Notification {
    protected channel: NotificationChannel;

    constructor(channel: NotificationChannel) {
      this.channel = channel;
    }

    setChannel(channel: NotificationChannel): void {
      this.channel = channel;
    }

    abstract notify(message: string): void;
  }

  class AlertNotification extends Notification {
    override notify(message: string): void {
      console.log("---> Notificación - Alerta");
      this.channel.send(message);
    }
  }

  class ReminderNotification extends Notification {
    override notify(message: string): void {
      console.log("----> Notificación - Recordatorio");
      this.channel.send(message);
    }
  }

  function main() {
    const alert = new AlertNotification(new EmailChannel());
    alert.notify("\nALERTA: Se ha detectado un acceso no autorizado.");

    alert.setChannel(new SMSChannel());
    alert.notify("\nALERTA: Se ha detectado un acceso no autorizado.");

    const reminder = new ReminderNotification(new SMSChannel());
    reminder.notify(
      "\nRECORDATORIO: Tienes que realizar la tarea antes de las 11:59pm",
    );

    reminder.setChannel(new PushNotificationChannel());
    reminder.notify(
      "\nRECORDATORIO: Tienes que realizar la tarea antes de las 11:59pm",
    );

    const mensaje = new AlertNotification(new WhatsAppChannel());
    mensaje.notify("\nTienes un mensaje");

    const recordatorioCita = new ReminderNotification(new WhatsAppChannel());
    recordatorioCita.notify(
      "\nRECORDATORIO: El ordinario es el dia 14 de Julio, no lo olvides.",
    );
  }

  main();
}
