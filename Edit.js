import React, {useState} from 'react';
import {View, Text, Button, TextInput, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from './Data';
import AsyncStorage from "@react-native-async-storage/async-storage";

const Edit = ({navigation, route}) => {
    const [letter, setLetter] = useState(route.params.key);
    const [type, setType] = useState(route.params.type);

    const setData = async (value) => {
        await AsyncStorage.setItem("alphadata", value);
        navigation.navigate('Home');
    };

    return (
        <View>
            <Text>Letter: </Text>
            <TextInput
                value={letter}
                maxLength={1}
                style={{borderWidth: 1}}
                onChangeText={setLetter}
            />

            <View style={{flexDirection: 'row'}}>
                <View style={{margin: 10, flex: 1}}>
                    <Picker selectedValue={type} onValueChange={setType}>
                        <Picker.Item label="Vowels" value="Vowels"/>
                        <Picker.Item label="Consonants" value="Consonants"/>
                    </Picker>

                    <Button
                        title="Save"
                        onPress={() => {
                            let mydata = JSON.parse(route.params.datastring);
                            let index = route.params.index;
                            let indexnum = 1;
                            if (route.params.type === 'Vowels') {
                                indexnum = 0;
                            }
                            let newIndexnum = 1;
                            if (type === 'Vowels') {
                                newIndexnum = 0;
                            }

                            let item = {key: letter.trim()};

                            if (indexnum === newIndexnum) {
                                mydata[indexnum].data[index] = item;
                            } else {
                                mydata[indexnum].data.splice(index, 1);
                                mydata[newIndexnum].data.push(item);
                            }

                            let stringdata = JSON.stringify(mydata);
                            setData(stringdata);


                        }}
                    />

                    <Button
                        title="Delete"
                        onPress={() => {

                            Alert.alert('Confirm Delete', 'Are you sure?', [
                                {
                                    text: 'Yes',
                                    onPress: () => {
                                        let mydata = JSON.parse(route.params.datastring);

                                        let indexnum = 1;
                                        if (route.params.type === 'Vowels') {
                                            indexnum = 0;
                                        }

                                        mydata[indexnum].data.splice(route.params.index, 1);

                                        let stringdata = JSON.stringify(mydata);
                                        setData(stringdata);
                                    },
                                },
                                {text: 'No'},
                            ]);
                        }}
                    />
                </View>
            </View>
        </View>
    );
};

export default Edit;