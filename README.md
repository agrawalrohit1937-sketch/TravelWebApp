# Wanderlust Travel Web App

A beautiful, responsive travel website built with Flask, HTML, CSS, and JavaScript.

## Features

- 🏠 **Home Page** - Hero section, search functionality, popular destinations
- 🌍 **Destinations Page** - Filterable destination gallery
- ℹ️ **About Page** - Company information and values
- 📧 **Contact Page** - Contact form and information
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Modern UI** - Beautiful gradients and animations
- 🔍 **Interactive Elements** - Search, filters, and form validation

## Project Structure

```
travel-webapp/
│
├── app.py                      # Flask application
├── templates/
│   ├── index.html              # Home page
│   ├── destinations.html       # Destinations page
│   ├── about.html              # About page
│   └── contact.html            # Contact page
│
└── static/
    ├── css/
    │   └── style.css           # Main stylesheet
    └── js/
        └── script.js           # JavaScript functionality
```

## Installation & Setup

1. **Install Flask** (if not already installed):
```bash
pip install flask
```

2. **Navigate to the project directory**:
```bash
cd travel-webapp
```

3. **Run the application**:
```bash
python app.py
```

4. **Open your browser** and visit:
```
http://127.0.0.1:5000/
```

## Pages

### Home Page (/)
- Hero section with call-to-action
- Search box for destinations
- Popular destinations showcase
- Features section
- Newsletter subscription

### Destinations (/destinations)
- Filterable destination cards
- Categories: All, Beach, Mountain, City, Adventure
- Responsive grid layout

### About (/about)
- Company story and mission
- Statistics showcase
- Core values

### Contact (/contact)
- Contact form with validation
- Contact information
- Map placeholder

## Technologies Used

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **Design**: Responsive, Mobile-first approach
- **Icons**: Unicode emojis
- **Images**: Unsplash (placeholder URLs)

## Features Implemented

### JavaScript Functionality:
- Mobile navigation toggle
- Search functionality
- Newsletter subscription with validation
- Destination filtering
- Contact form validation
- Smooth scroll
- Scroll animations
- Interactive elements

### CSS Features:
- CSS Grid & Flexbox layouts
- Gradient backgrounds
- Hover animations
- Responsive breakpoints
- Modern card designs
- Smooth transitions

## Customization

### To add more destinations:
Edit the destination cards in `destinations.html` and add the `data-category` attribute.

### To change colors:
Modify the gradient colors in `style.css` (search for `linear-gradient`).

### To add new pages:
1. Create a new route in `app.py`
2. Create a new HTML template in `templates/`
3. Add navigation link in all pages

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

- [ ] Database integration for destinations
- [ ] User authentication
- [ ] Booking system
- [ ] Payment gateway
- [ ] Admin panel
- [ ] Blog section
- [ ] Reviews and ratings
- [ ] Multi-language support

## License

This project is open source and available for educational purposes.

## Author

Created with ❤️ for travel enthusiasts

---

**Note**: This is a demo application. The search, booking, and contact form submissions are simulated and don't actually send data to a backend.