import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Button, 
  AppBar, 
  Toolbar, 
  Box,
  Chip,
  Rating,
  TextField,
  IconButton
} from '@mui/material';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import {
  RestaurantMenu as RestaurantMenuIcon,
  ShoppingCart as ShoppingCartIcon,
  LocalOffer as LocalOfferIcon,
  DeliveryDining as DeliveryDiningIcon,
  Search as SearchIcon,
  Menu as MenuIcon
} from '@mui/icons-material';
import axios from 'axios';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF6B6B',
      light: '#FF8E8E',
      dark: '#CC5656',
    },
    secondary: {
      main: '#4ECDC4',
      light: '#71D7D0',
      dark: '#3EA49D',
    },
    background: {
      default: '#F8F9FA',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 600,
    },
    h3: {
      fontWeight: 600,
    },
  },
});

function App() {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchRestaurants();
    // Load cart from localStorage
    const savedCart = localStorage.getItem('foodDeliveryCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    // Save cart to localStorage
    localStorage.setItem('foodDeliveryCart', JSON.stringify(cart));
  }, [cart]);

  const fetchRestaurants = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/restaurants');
      setRestaurants(response.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching restaurants:', error);
      setLoading(false);
    }
  };

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price, 0).toFixed(2);
  };

  const filteredRestaurants = restaurants.filter(restaurant =>
    restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: 'background.default' }}>
        {/* Navigation Bar */}
        <AppBar position="static" elevation={0} sx={{ bgcolor: 'white', color: 'text.primary' }}>
          <Container maxWidth="lg">
            <Toolbar disableGutters>
              <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                <RestaurantMenuIcon sx={{ mr: 1, color: 'primary.main' }} />
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'primary.main' }}>
                  FoodExpress
                </Typography>
              </Box>
              
              <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, mr: 4 }}>
                <Button color="inherit">Home</Button>
                <Button color="inherit">Restaurants</Button>
                <Button color="inherit">Orders</Button>
                <Button color="inherit">About</Button>
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <IconButton color="inherit">
                  <ShoppingCartIcon />
                  {cart.length > 0 && (
                    <Chip 
                      label={cart.length} 
                      size="small" 
                      sx={{ 
                        position: 'absolute', 
                        top: 0, 
                        right: 0,
                        bgcolor: 'primary.main',
                        color: 'white',
                        fontSize: '0.7rem',
                        height: 20,
                        minWidth: 20
                      }}
                    />
                  )}
                </IconButton>
                <Button variant="contained" color="primary" sx={{ borderRadius: 2 }}>
                  Sign In
                </Button>
                <IconButton sx={{ display: { md: 'none' } }}>
                  <MenuIcon />
                </IconButton>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>

        {/* Hero Section */}
        <Box sx={{ bgcolor: 'primary.main', color: 'white', py: 8 }}>
          <Container maxWidth="lg">
            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={6}>
                <Typography variant="h1" gutterBottom sx={{ fontWeight: 800 }}>
                  Delicious Food Delivered Fast
                </Typography>
                <Typography variant="h5" gutterBottom sx={{ opacity: 0.9, mb: 4 }}>
                  Order from the best restaurants in town. Delivered to your doorstep in minutes.
                </Typography>
                <Box sx={{ display: 'flex', gap: 2, mb: 4 }}>
                  <Button 
                    variant="contained" 
                    sx={{ 
                      bgcolor: 'white', 
                      color: 'primary.main',
                      '&:hover': { bgcolor: '#f0f0f0' }
                    }}
                  >
                    Order Now
                  </Button>
                  <Button variant="outlined" sx={{ borderColor: 'white', color: 'white' }}>
                    View Restaurants
                  </Button>
                </Box>
                <Box sx={{ display: 'flex', gap: 4 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <DeliveryDiningIcon />
                    <Typography>Fast Delivery</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LocalOfferIcon />
                    <Typography>Best Prices</Typography>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box 
                  sx={{ 
                    height: 300, 
                    bgcolor: 'rgba(255,255,255,0.1)', 
                    borderRadius: 4,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Typography variant="h4" sx={{ opacity: 0.8 }}>
                    🍕 🍔 🍣 🥗
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* Search Bar */}
        <Container maxWidth="lg" sx={{ mt: -4, mb: 6 }}>
          <Box sx={{ 
            bgcolor: 'white', 
            borderRadius: 3, 
            p: 2, 
            boxShadow: 3,
            display: 'flex',
            gap: 2
          }}>
            <TextField
              fullWidth
              placeholder="Search restaurants or cuisine..."
              variant="outlined"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
              }}
            />
            <Button variant="contained" color="primary" sx={{ borderRadius: 2 }}>
              Search
            </Button>
          </Box>
        </Container>

        {/* Main Content */}
        <Container maxWidth="lg" sx={{ py: 4 }}>
          {/* Featured Restaurants */}
          <Typography variant="h3" gutterBottom sx={{ mb: 4 }}>
            Featured Restaurants
          </Typography>

          {loading ? (
            <Typography align="center" sx={{ mt: 4 }}>Loading restaurants...</Typography>
          ) : (
            <Grid container spacing={4}>
              {filteredRestaurants.map((restaurant) => (
                <Grid item key={restaurant.id} xs={12} sm={6} md={4}>
                  <Card sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    borderRadius: 3,
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6
                    }
                  }}>
                    <CardMedia
                      component="img"
                      height="160"
                      image={restaurant.image}
                      alt={restaurant.name}
                      sx={{ objectFit: 'cover' }}
                    />
                    {restaurant.featured && (
                      <Chip 
                        label="Featured" 
                        color="primary" 
                        size="small" 
                        sx={{ 
                          position: 'absolute', 
                          top: 16, 
                          left: 16,
                          fontWeight: 600
                        }}
                      />
                    )}
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Typography gutterBottom variant="h5" component="div">
                        {restaurant.name}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Rating value={restaurant.rating} precision={0.1} readOnly size="small" />
                        <Typography variant="body2" sx={{ ml: 1 }}>
                          {restaurant.rating} • {restaurant.deliveryTime}
                        </Typography>
                      </Box>
                      <Chip 
                        label={restaurant.cuisine} 
                        size="small" 
                        variant="outlined"
                        sx={{ mr: 1 }}
                      />
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {restaurant.location} • Min. order: ${restaurant.minOrder}
                      </Typography>
                    </CardContent>
                    <Box sx={{ p: 2, pt: 0 }}>
                      <Button 
                        variant="contained" 
                        fullWidth
                        onClick={() => addToCart({
                          id: restaurant.id,
                          name: restaurant.name,
                          price: restaurant.minOrder
                        })}
                      >
                        View Menu
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Cart Summary */}
          {cart.length > 0 && (
            <Box sx={{ 
              position: 'fixed', 
              bottom: 0, 
              left: 0, 
              right: 0, 
              bgcolor: 'white', 
              boxShadow: 3,
              p: 2,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <Box>
                <Typography variant="h6">
                  {cart.length} items in cart
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total: ${getCartTotal()}
                </Typography>
              </Box>
              <Button variant="contained" color="primary" size="large">
                Checkout
              </Button>
            </Box>
          )}

          {/* Features Section */}
          <Box sx={{ mt: 8, mb: 6 }}>
            <Typography variant="h3" gutterBottom align="center">
              Why Choose FoodExpress?
            </Typography>
            <Grid container spacing={4} sx={{ mt: 2 }}>
              {[
                { icon: '🚀', title: 'Fast Delivery', desc: 'Average 30-minute delivery' },
                { icon: '💰', title: 'Best Prices', desc: 'Competitive pricing guaranteed' },
                { icon: '🍽️', title: 'Wide Selection', desc: '100+ restaurant partners' },
                { icon: '🔒', title: 'Secure Payment', desc: 'SSL encrypted payments' },
                { icon: '⭐', title: 'Top Rated', desc: '4.8/5 customer rating' },
                { icon: '📱', title: 'Easy App', desc: 'User-friendly interface' },
              ].map((feature, index) => (
                <Grid item xs={6} md={4} key={index}>
                  <Card variant="outlined" sx={{ p: 3, height: '100%', textAlign: 'center' }}>
                    <Typography variant="h2" sx={{ mb: 2 }}>{feature.icon}</Typography>
                    <Typography variant="h6" gutterBottom>{feature.title}</Typography>
                    <Typography variant="body2" color="text.secondary">{feature.desc}</Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Footer */}
          <Box sx={{ mt: 8, pt: 4, borderTop: 1, borderColor: 'divider' }}>
            <Grid container spacing={4}>
              <Grid item xs={12} md={4}>
                <Typography variant="h6" gutterBottom>
                  <RestaurantMenuIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                  FoodExpress
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Delivering happiness since 2024. Order your favorite food from the best restaurants.
                </Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle2" gutterBottom>Company</Typography>
                <Typography variant="body2" color="text.secondary">About Us</Typography>
                <Typography variant="body2" color="text.secondary">Careers</Typography>
                <Typography variant="body2" color="text.secondary">Contact</Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle2" gutterBottom>Legal</Typography>
                <Typography variant="body2" color="text.secondary">Terms</Typography>
                <Typography variant="body2" color="text.secondary">Privacy</Typography>
                <Typography variant="body2" color="text.secondary">Cookies</Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle2" gutterBottom>Support</Typography>
                <Typography variant="body2" color="text.secondary">Help Center</Typography>
                <Typography variant="body2" color="text.secondary">FAQ</Typography>
                <Typography variant="body2" color="text.secondary">Live Chat</Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography variant="subtitle2" gutterBottom>Download</Typography>
                <Typography variant="body2" color="text.secondary">iOS App</Typography>
                <Typography variant="body2" color="text.secondary">Android App</Typography>
              </Grid>
            </Grid>
            <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 4 }}>
              © 2024 FoodExpress. Generated by HEPHAESTUS L3.
            </Typography>
          </Box>
        </Container>
      </Box>
    </ThemeProvider>
  );
}

export default App;