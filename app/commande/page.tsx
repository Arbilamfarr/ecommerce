'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle, CreditCard, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { AuthDialog } from '@/components/AuthDialog';
import { toast } from 'sonner';

export default function CommandePage() {
  const [step, setStep] = useState(1);
  const [showAuth, setShowAuth] = useState(false);
  const [orderData, setOrderData] = useState({
    shipping: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      postalCode: '',
      country: 'France'
    },
    payment: {
      method: 'card',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
      cardName: ''
    }
  });

  const { state, dispatch } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const handleNextStep = () => {
    if (step === 1 && !user) {
      setShowAuth(true);
      return;
    }
    setStep(step + 1);
  };

  const handlePlaceOrder = () => {
    // Simulation de la commande
    toast.success('Commande passée avec succès !');
    dispatch({ type: 'CLEAR_CART' });
    setStep(4);
  };

  if (state.items.length === 0 && step < 4) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-xl text-gray-500 mb-4">Votre panier est vide</p>
          <Button onClick={() => router.push('/boutique')}>
            Continuer vos achats
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center space-x-8">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    step >= stepNumber
                      ? 'bg-primary text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                >
                  {step > stepNumber ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    stepNumber
                  )}
                </div>
                {stepNumber < 3 && (
                  <div
                    className={`w-16 h-1 ml-4 ${
                      step > stepNumber ? 'bg-primary' : 'bg-gray-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-4 px-8">
            <span className="text-sm text-gray-600">Connexion</span>
            <span className="text-sm text-gray-600">Livraison</span>
            <span className="text-sm text-gray-600">Paiement</span>
          </div>
        </div>

        {/* Step 1: Authentication */}
        {step === 1 && (
          <div className="max-w-md mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Connexion</CardTitle>
              </CardHeader>
              <CardContent>
                {user ? (
                  <div className="text-center">
                    <p className="mb-4">Connecté en tant que {user.name}</p>
                    <Button onClick={handleNextStep} className="w-full">
                      Continuer
                    </Button>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="mb-4">Connectez-vous pour continuer</p>
                    <Button onClick={() => setShowAuth(true)} className="w-full">
                      Se connecter
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 2: Shipping */}
        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Adresse de livraison</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Prénom</Label>
                    <Input
                      id="firstName"
                      value={orderData.shipping.firstName}
                      onChange={(e) =>
                        setOrderData({
                          ...orderData,
                          shipping: { ...orderData.shipping, firstName: e.target.value }
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nom</Label>
                    <Input
                      id="lastName"
                      value={orderData.shipping.lastName}
                      onChange={(e) =>
                        setOrderData({
                          ...orderData,
                          shipping: { ...orderData.shipping, lastName: e.target.value }
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={orderData.shipping.email}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        shipping: { ...orderData.shipping, email: e.target.value }
                      })
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <Input
                    id="phone"
                    value={orderData.shipping.phone}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        shipping: { ...orderData.shipping, phone: e.target.value }
                      })
                    }
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={orderData.shipping.address}
                    onChange={(e) =>
                      setOrderData({
                        ...orderData,
                        shipping: { ...orderData.shipping, address: e.target.value }
                      })
                    }
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="city">Ville</Label>
                    <Input
                      id="city"
                      value={orderData.shipping.city}
                      onChange={(e) =>
                        setOrderData({
                          ...orderData,
                          shipping: { ...orderData.shipping, city: e.target.value }
                        })
                      }
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="postalCode">Code postal</Label>
                    <Input
                      id="postalCode"
                      value={orderData.shipping.postalCode}
                      onChange={(e) =>
                        setOrderData({
                          ...orderData,
                          shipping: { ...orderData.shipping, postalCode: e.target.value }
                        })
                      }
                      required
                    />
                  </div>
                </div>

                <Button onClick={handleNextStep} className="w-full">
                  Continuer vers le paiement
                </Button>
              </CardContent>
            </Card>

            {/* Résumé commande */}
            <Card>
              <CardHeader>
                <CardTitle>Résumé de votre commande</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {state.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>{item.name} x {item.quantity}</span>
                      <span>{(item.price * item.quantity).toFixed(2)} €</span>
                    </div>
                  ))}
                  <Separator />
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>{state.total.toFixed(2)} €</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Méthode de paiement</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <RadioGroup
                  value={orderData.payment.method}
                  onValueChange={(value) =>
                    setOrderData({
                      ...orderData,
                      payment: { ...orderData.payment, method: value }
                    })
                  }
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex items-center">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Carte bancaire
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <Label htmlFor="paypal">PayPal</Label>
                  </div>
                </RadioGroup>

                {orderData.payment.method === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardName">Nom sur la carte</Label>
                      <Input
                        id="cardName"
                        value={orderData.payment.cardName}
                        onChange={(e) =>
                          setOrderData({
                            ...orderData,
                            payment: { ...orderData.payment, cardName: e.target.value }
                          })
                        }
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="cardNumber">Numéro de carte</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={orderData.payment.cardNumber}
                        onChange={(e) =>
                          setOrderData({
                            ...orderData,
                            payment: { ...orderData.payment, cardNumber: e.target.value }
                          })
                        }
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiryDate">Date d'expiration</Label>
                        <Input
                          id="expiryDate"
                          placeholder="MM/AA"
                          value={orderData.payment.expiryDate}
                          onChange={(e) =>
                            setOrderData({
                              ...orderData,
                              payment: { ...orderData.payment, expiryDate: e.target.value }
                            })
                          }
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          value={orderData.payment.cvv}
                          onChange={(e) =>
                            setOrderData({
                              ...orderData,
                              payment: { ...orderData.payment, cvv: e.target.value }
                            })
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>
                )}

                <Button onClick={handlePlaceOrder} className="w-full">
                  Finaliser la commande
                </Button>
              </CardContent>
            </Card>

            {/* Résumé final */}
            <Card>
              <CardHeader>
                <CardTitle>Récapitulatif</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Livraison</h4>
                    <p className="text-sm text-gray-600">
                      {orderData.shipping.firstName} {orderData.shipping.lastName}<br />
                      {orderData.shipping.address}<br />
                      {orderData.shipping.postalCode} {orderData.shipping.city}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-semibold mb-2">Articles</h4>
                    {state.items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <span>{item.name} x {item.quantity}</span>
                        <span>{(item.price * item.quantity).toFixed(2)} €</span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span>{state.total.toFixed(2)} €</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Step 4: Confirmation */}
        {step === 4 && (
          <div className="text-center">
            <Card className="max-w-md mx-auto">
              <CardContent className="p-8">
                <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-4">Commande confirmée !</h2>
                <p className="text-gray-600 mb-6">
                  Votre commande a été passée avec succès. Vous recevrez un email de confirmation.
                </p>
                <Button onClick={() => router.push('/')} className="w-full">
                  Retour à l'accueil
                </Button>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      <AuthDialog isOpen={showAuth} onClose={() => setShowAuth(false)} />
    </div>
  );
}