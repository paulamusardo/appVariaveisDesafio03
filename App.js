import React from 'react';
import { View, Text, Image } from 'react-native';

export default function App() {

  const BG_CABECALHO = '#2b5496';
  const BG_CORPO = '#ffffff';     
  const COR_BOTAO_VERDE = 'rgb(53, 144, 7)'; 
  const COR_BARRA_FUNDO = '#6c8cc7'; 
  const COR_TEXTO_CINZA = '#7f8c8d'; 
  const COR_TITULO = '#4b6584';   

  const TITULO_PAGINA = "Home";
  const TITULO_PROJETO = "Verona";
  const DESC_PROJETO = "Localizada no Vêneto, na Itália, ela é mundialmente famosa por ser o palco da tragédia de Romeu e Julieta, de Shakespeare, atraindo milhares de corações românticos à icônica sacada da Casa de Giulietta";
  const SUBTITULO_BOTAO = "Saiba mais!";

  const VALOR_ARRECADADO = "$0";
  const VALOR_META = "$110,000";
  const VALOR_BTN_1 = "Arena de Verona";
  const VALOR_BTN_2 = "Piazza delle Erbe";
  const VALOR_BTN_3 = "Rio Adige";
  const VALOR_BTN_4 = "Casa de Giulietta";

  return (
    <View style={{ flex: 1, backgroundColor: BG_CABECALHO, paddingLeft: 10, paddingRight: 10 }}>
      
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 25, paddingTop: 40 }}>
        
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <Text style={{ color: '#ffffff', fontSize: 18, marginRight: 10 }}>{'<'}</Text>
          <Text style={{ color: '#ffffff', fontSize: 18 }}>{TITULO_PAGINA}</Text>
        </View>
        
        <View style={{ flexDirection: 'row', gap: 15 }}>
          <Text style={{ fontSize: 24 }}>👤</Text>
          <Text style={{ fontSize: 24 }}>🔔</Text>
        </View>
      </View>

      <View style={{ flex: 1, backgroundColor: BG_CORPO, borderTopLeftRadius: 30, borderTopRightRadius: 30, overflow: 'hidden' }}>
        
        <View style={{ height: 220, width: '100%', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f39c12' }}>
          <Image 
            source={require('./img/img3.jpg')} 
            style={{ width: '100%', height: '100%', position: 'absolute' }} 
          />
          
          <View style={{ width: 70, height: 70, backgroundColor: 'rgba(255, 255, 255, 0.6)', borderRadius: 35, justifyContent: 'center', alignItems: 'center' }}>
            <Text style={{ color: '#ffffff', fontSize: 35, marginLeft: 5 }}>▶</Text>
          </View>
        </View>
        <View style={{ paddingLeft: 10, paddingRight: 10 }}>
          <Text style={{ color: COR_TITULO, fontSize: 22, fontWeight: 'bold', marginBottom: 10 }}>
            {TITULO_PROJETO}
          </Text>
          <Text style={{ color: COR_TEXTO_CINZA, fontSize: 14, lineHeight: 20, marginBottom: 25 }}>
            {DESC_PROJETO}
          </Text>

          <View style={{ height: 15, backgroundColor: COR_BARRA_FUNDO, borderRadius: 10, flexDirection: 'row', marginBottom: 10 }}>
            <View style={{ width: '70%', backgroundColor: COR_BOTAO_VERDE, borderRadius: 10 }}>
            </View>
          </View>
          
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 30 }}>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 14 }}>{VALOR_ARRECADADO}</Text>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 14 }}>{VALOR_META}</Text>
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>
            
            <View style={{ width: '47%', marginBottom: 20, alignItems: 'center' }}>
              <View style={{ backgroundColor: COR_BOTAO_VERDE, width: '100%', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 8 }}>
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>{VALOR_BTN_1}</Text>
              </View>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 12 }}>{SUBTITULO_BOTAO}</Text>
            </View>

            <View style={{ width: '47%', marginBottom: 20, alignItems: 'center' }}>
              <View style={{ backgroundColor: COR_BOTAO_VERDE, width: '100%', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 8 }}>
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>{VALOR_BTN_2}</Text>
              </View>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 12 }}>{SUBTITULO_BOTAO}</Text>
            </View>

            <View style={{ width: '47%', marginBottom: 20, alignItems: 'center' }}>
              <View style={{ backgroundColor: COR_BOTAO_VERDE, width: '100%', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 8 }}>
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>{VALOR_BTN_3}</Text>
              </View>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 12 }}>{SUBTITULO_BOTAO}</Text>
            </View>

            <View style={{ width: '47%', marginBottom: 20, alignItems: 'center' }}>
              <View style={{ backgroundColor: COR_BOTAO_VERDE, width: '100%', paddingVertical: 15, borderRadius: 10, alignItems: 'center', marginBottom: 8 }}>
                <Text style={{ color: '#ffffff', fontWeight: 'bold', fontSize: 16 }}>{VALOR_BTN_4}</Text>
              </View>
              <Text style={{ color: COR_TEXTO_CINZA, fontSize: 12 }}>{SUBTITULO_BOTAO}</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}